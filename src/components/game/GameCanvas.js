'use client';

import { useEffect, useRef } from 'react';
import { createEngine, H } from './engine/engine';
const frame1Src = '/game/climber_1.png';
const frame2Src = '/game/climber_2.png';

function loadImage(src) {
  const img = new Image();
  img.src = src;
  return img;
}

/**
 * Owns the <canvas> and the requestAnimationFrame loop.
 * Hands the engine back to the parent via `engineRef` so React UI
 * (buttons, overlays) can call start()/setKey().
 *
 * `width` is the game-world width in logical units (height is always H);
 * `scale` maps logical units to CSS pixels.
 */
export default function GameCanvas({ engineRef, onHud, scale, width }) {
  const canvasRef = useRef(null);
  const onHudRef = useRef(onHud);
  useEffect(() => {
    onHudRef.current = onHud;
  }, [onHud]);

  useEffect(() => {
    const engine = createEngine({
      frames: [loadImage(frame1Src), loadImage(frame2Src)],
      onHud: (hud) => onHudRef.current(hud),
    });
    engineRef.current = engine;

    const ctx = canvasRef.current.getContext('2d');
    let raf;
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      engine.update(dt);
      engine.draw(ctx);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      engineRef.current = null;
    };
  }, [engineRef]);

  // size the backing store to the screen (sharp on high-DPI) and tell the
  // engine how wide the world is
  useEffect(() => {
    const canvas = canvasRef.current;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * scale * dpr);
    canvas.height = Math.round(H * scale * dpr);
    canvas.getContext('2d').setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
    engineRef.current?.setWidth(width);
  }, [scale, width, engineRef]);

  return <canvas ref={canvasRef} className="game-canvas" />;
}
