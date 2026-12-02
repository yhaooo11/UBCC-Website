'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import GameCanvas from './GameCanvas';
import Hud from './Hud';
import Overlay from './Overlay';
import QuizOverlay from './QuizOverlay';
import { createTriviaDeck, levelFor } from './engine/trivia';
import { H } from './engine/engine';

const BEST_KEY = 'cc_best';
const readBest = () => {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
};
const saveBest = (v) => {
  try {
    localStorage.setItem(BEST_KEY, String(v));
  } catch {
    /* storage unavailable */
  }
};

// Fill the game stage: height is always H logical units, and the world
// width stretches to match the stage's shape.
function useViewport(stageRef) {
  const [view, setView] = useState(null);
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const calc = () => {
      const { width: w, height: h } = el.getBoundingClientRect();
      if (!w || !h) return;
      const scale = h / H;
      setView({ scale, width: Math.round(w / scale) });
    };
    calc();
    let t;
    // debounce: the cliff texture is regenerated when the width changes
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = setTimeout(calc, 120);
    });
    ro.observe(el);
    return () => {
      clearTimeout(t);
      ro.disconnect();
    };
  }, [stageRef]);
  return view;
}

export default function ClimbingGame() {
  const engineRef = useRef(null);
  const stageRef = useRef(null);
  const view = useViewport(stageRef);
  const [hud, setHud] = useState({ phase: 'title', height: 0, maxHeight: 0, catches: 0 });
  const [best, setBest] = useState(readBest);
  const [question, setQuestion] = useState(null);
  const nextQuestion = useRef(createTriviaDeck());
  const phaseRef = useRef('title');

  const onHud = useCallback((next) => {
    // the rope just caught a fall: pull a fresh trivia question, harder the
    // longer this run has been going
    if (next.phase === 'quiz' && phaseRef.current !== 'quiz') {
      setQuestion(nextQuestion.current(levelFor(engineRef.current?.playSeconds ?? 0)));
    }
    phaseRef.current = next.phase;
    setHud(next);
    if (next.phase === 'over') {
      setBest((b) => {
        const nb = Math.max(b, next.maxHeight);
        if (nb !== b) saveBest(nb);
        return nb;
      });
    }
  }, []);

  const start = useCallback(() => engineRef.current?.start(), []);
  const answerQuiz = useCallback((correct) => engineRef.current?.answerQuiz(correct), []);

  // keyboard controls
  useEffect(() => {
    const handle = (down) => (e) => {
      const k = e.key.toLowerCase();
      if (k === 'arrowleft' || k === 'a') {
        engineRef.current?.setKey('left', down);
        e.preventDefault();
      } else if (k === 'arrowright' || k === 'd') {
        engineRef.current?.setKey('right', down);
        e.preventDefault();
      } else if (down && (k === ' ' || k === 'enter') && ['title', 'over'].includes(engineRef.current?.phase)) {
        e.preventDefault();
        start();
      }
    };
    const kd = handle(true);
    const ku = handle(false);
    window.addEventListener('keydown', kd);
    window.addEventListener('keyup', ku);
    return () => {
      window.removeEventListener('keydown', kd);
      window.removeEventListener('keyup', ku);
    };
  }, [start]);

  // touch / mouse: hold left or right half of the screen
  const padProps = (dir) => ({
    onPointerDown: (e) => {
      e.preventDefault();
      engineRef.current?.setKey(dir, true);
    },
    onPointerUp: () => engineRef.current?.setKey(dir, false),
    onPointerCancel: () => engineRef.current?.setKey(dir, false),
    onPointerLeave: () => engineRef.current?.setKey(dir, false),
  });

  return (
    <div className="cc-game stage" ref={stageRef}>
      {view && <GameCanvas engineRef={engineRef} onHud={onHud} scale={view.scale} width={view.width} />}

      {['play', 'falling', 'quiz', 'dropping'].includes(hud.phase) && (
        <Hud height={hud.height} best={hud.maxHeight} catches={hud.catches} />
      )}

      {hud.phase === 'play' && (
        <>
          <div className="pads">
            <div className="pad" {...padProps('left')}>
              <span>◀</span>
            </div>
            <div className="pad" {...padProps('right')}>
              <span>▶</span>
            </div>
          </div>
        </>
      )}

      {hud.phase === 'quiz' && question && (
        <QuizOverlay key={question.q} question={question} catchesLeft={hud.catches} onDone={answerQuiz} />
      )}

      {hud.phase === 'title' && (
        <Overlay
          title="Climbing Club"
          lines={[
            'Climb as high as you can and dodge the falling rocks',
            'Pass close to bolts to clip a quickdraw',
            'If a rock hits you, your highest quickdraw catches you and you get a climbing question',
            'Right: unclip and keep climbing. Wrong: it rips and you fall to the next quickdraw',
            'You can re-clip any bolt you fall past on your way back up',
            'The longer you climb, the harder the questions get',
            'Hit with no quickdraws clipped = game over',
            '← → or A / D · hold left / right on touch',
          ]}
          buttonLabel="Start climbing"
          onStart={start}
        />
      )}

      {hud.phase === 'over' && (
        <Overlay
          title="Rockfall!"
          lines={['You ran out of quickdraws to catch you!', `You climbed ${hud.maxHeight} m`, `Best: ${best} m`]}
          buttonLabel="Climb again"
          onStart={start}
        />
      )}
    </div>
  );
}
