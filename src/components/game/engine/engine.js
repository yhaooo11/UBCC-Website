// Pure game logic + canvas drawing. No React in here: the engine owns all
// per-frame state so the 60fps loop never triggers React re-renders.
import { makeRockTexture } from './rockTexture.js';

export const H = 800; // logical height is fixed; width follows the screen's shape
export const BASE_W = 480; // width the difficulty was tuned for

const INK = '#4a2614';
const SPRITE_H = 170;
const SPRITE_W = (SPRITE_H * 290) / 626;

const rand = (a, b) => a + Math.random() * (b - a);
const lerp = (a, b, t) => a + (b - a) * t;

function blob(n, r, jitterLo, jitterHi) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    pts.push([Math.cos(a) * r * rand(jitterLo, jitterHi), Math.sin(a) * r * rand(jitterLo, jitterHi)]);
  }
  return pts;
}

const BOLT_GAP_MIN = 220; // vertical spacing between bolts
const BOLT_GAP_MAX = 300;
const CLIP_REACH = 70; // how far sideways the climber can reach to clip
const DROP_TIME = 1.3; // seconds of falling before the game-over screen

const TILE_H = 1200; // height of the seamless rock texture
// how fast the game gets harder: 1 = original pace, lower = ramps up more slowly
const DIFFICULTY_RAMP = 0.6;

/**
 * @param {object} opts
 * @param {HTMLImageElement[]} opts.frames  the two climber frames
 * @param {(hud: {phase: string, height: number, maxHeight: number, catches: number}) => void} opts.onHud
 *        called only when something the React UI shows has changed
 */
export function createEngine({ frames, onHud }) {
  const keys = { left: false, right: false };
  // title | play | falling (rope is catching a fall) | quiz (waiting on trivia)
  //   | dropping (falling with nothing to catch you) | over
  let phase = 'title';
  let player, rocks, dust, wallOffset, height, maxHeight, speed, spawnTimer, shake;
  let time; // always ticks: drives little animations
  let playTime; // only ticks while climbing: drives difficulty
  let bolts, boltGap, lastBoltX;
  let caughtBy; // the quickdraw that caught the current fall
  let fall; // in-progress fall animation (caught by a quickdraw)
  let drop; // in-progress fall with nothing to catch you
  let lastHud = '';
  let W = BASE_W;
  let rockFace = makeRockTexture(W, TILE_H);

  function reset() {
    player = { x: W / 2, y: H - 190, vx: 0, frame: 0, frameT: 0, tilt: 0, hurt: 0 };
    rocks = [];
    dust = [];
    // bolts already on screen above the climber at the start
    bolts = [];
    lastBoltX = W / 2;
    let y = player.y - 90;
    for (; y > -30; y -= rand(BOLT_GAP_MIN, BOLT_GAP_MAX)) bolts.push(newBolt(y));
    boltGap = Math.max(0, rand(BOLT_GAP_MIN, BOLT_GAP_MAX) - (y + 30));
    caughtBy = null;
    fall = null;
    drop = null;
    wallOffset = 0;
    height = 0;
    maxHeight = 0;
    speed = 70;
    spawnTimer = 1.2;
    time = 0;
    playTime = 0;
    shake = 0;
  }
  reset();

  function emitHud() {
    const hud = { phase, height: Math.floor(height), maxHeight: Math.floor(maxHeight), catches: clippedCount() };
    const key = `${hud.phase}|${hud.height}|${hud.maxHeight}|${hud.catches}`;
    if (key !== lastHud) {
      lastHud = key;
      onHud(hud);
    }
  }

  function start() {
    if (phase !== 'title' && phase !== 'over') return;
    reset();
    phase = 'play';
    emitHud();
  }

  // every clipped quickdraw can catch a fall
  const clippedCount = () => bolts.reduce((n, b) => n + (b.clipped ? 1 : 0), 0);
  // the highest clipped quickdraw is the one that catches you
  const highestClipped = () => bolts.filter((b) => b.clipped).sort((p, q) => p.y - q.y)[0];

  // a rock hit you but the rope catches you: fall back to the last quickdraw
  function startFall() {
    caughtBy = highestClipped();
    // every bolt above the quickdraw that catches you is one you fall past:
    // you can clip it again on the way back up
    for (const bolt of bolts) if (bolt.y < caughtBy.y) bolt.stripped = false;
    phase = 'falling';
    keys.left = keys.right = false;
    player.vx = 0;
    rocks = [];
    // end with the quickdraw just above the climber's shoulder
    const dist = Math.max(0, caughtBy.y - (player.y - 40));
    fall = {
      dist,
      t: 0,
      dur: Math.min(1.6, 0.7 + dist / 1500), // longer falls take a bit longer
      done: 0,
      x0: player.x,
      x1: Math.max(40, Math.min(W - 40, caughtBy.x)),
    };
    emitHud();
  }

  // move the whole world by dy (negative = scroll back down the cliff)
  function scrollWorld(dy) {
    wallOffset += dy;
    for (const b of bolts) b.y += dy;
    for (const r of rocks) r.y += dy;
    boltGap -= dy;
  }

  // React calls this once the trivia question has been answered.
  // Either way the quickdraw that caught you is used up. Right: unclip it and
  // climb on from here (that bolt can't be clipped again until you fall past it).
  // Wrong: it rips out and you fall to the next quickdraw down, or off the wall
  // if there isn't one; you can re-clip every bolt you fell past.
  function answerQuiz(correct) {
    if (phase !== 'quiz') return;
    if (caughtBy) {
      caughtBy.clipped = false;
      caughtBy.stripped = true;
      burst(caughtBy.x, caughtBy.y + 20, 10, '#eef2f4');
    }
    caughtBy = null;
    if (!correct) {
      if (clippedCount() > 0) startFall();
      else startDrop();
      return;
    }
    phase = 'play';
    rocks = [];
    spawnTimer = 1.0; // a moment to get going again
    player.hurt = 1.2;
    emitHud();
  }

  function setKey(dir, down) {
    keys[dir] = down;
  }

  // called when the window changes shape: widen/narrow the cliff to fill it
  function setWidth(w) {
    w = Math.round(w);
    if (w === W) return;
    W = w;
    rockFace = makeRockTexture(W, TILE_H);
    player.x = phase === 'play' ? Math.max(40, Math.min(W - 40, player.x)) : W / 2;
    for (const b of bolts) b.x = Math.max(60, Math.min(W - 60, b.x));
    lastBoltX = Math.max(60, Math.min(W - 60, lastBoltX));
    for (const r of rocks) r.x = Math.max(r.r, Math.min(W - r.r, r.x));
  }

  // bolts follow a wandering line up the cliff, like a real bolted route
  function newBolt(y) {
    lastBoltX = Math.max(60, Math.min(W - 60, lastBoltX + rand(-110, 110)));
    return { x: lastBoltX, y, clipped: false, clipT: 0 };
  }

  function spawnRock() {
    const big = Math.random() < 0.25 + Math.min(playTime / 40, 0.35);
    const r = big ? rand(26, 40) : rand(13, 22);
    // some rocks aim near the player so you can't just sit still (more over time)
    const aimed = Math.random() < 0.32 + Math.min(playTime / 120, 0.2);
    const x = aimed ? player.x + rand(-60, 60) : rand(r, W - r);
    rocks.push({
      x: Math.max(r, Math.min(W - r, x)),
      y: -r - 60,
      r,
      pts: blob(8 + ((Math.random() * 4) | 0), r, 0.75, 1.1),
      vy: rand(180, 250) + Math.min(playTime * 4.5, 280),
      vx: rand(-25, 25) * (1 + Math.min(playTime / 30, 1.5)),
      rot: rand(0, 6.28),
      vr: rand(-3, 3),
      warn: Math.max(0.5, 0.8 - playTime * 0.005), // less warning time as you go
      shade: rand(0.85, 1.1),
    });
  }

  function burst(x, y, n, color) {
    for (let i = 0; i < n; i++) {
      dust.push({ x, y, vx: rand(-160, 160), vy: rand(-220, 40), life: rand(0.4, 0.8), s: rand(2, 6), color });
    }
  }

  function update(dt) {
    time += dt;
    if (phase === 'play') {
      playTime += dt * DIFFICULTY_RAMP;
      speed = 75 + Math.min(playTime * 4, 150);
    }
    const climb = phase === 'title' ? 40 : phase === 'play' ? speed : 0;

    // scroll the cliff down so the climber appears to go up
    wallOffset += climb * dt;

    // bolts are fixed to the rock, so they scroll with it
    for (const b of bolts) {
      b.y += climb * dt;
      if (b.clipped) b.clipT += dt;
    }
    boltGap -= climb * dt;
    if (boltGap <= 0) {
      bolts.push(newBolt(-30));
      boltGap = rand(BOLT_GAP_MIN, BOLT_GAP_MAX);
    }
    // drop bolts once they're well off screen, but keep clipped ones: a
    // wrong answer can send the next fall back down to them
    bolts = bolts.filter((b) => b.y < H + 300 || b.clipped);

    // flip between the two sprite frames (frozen unless climbing)
    const moving = keys.left !== keys.right;
    const frameTime =
      phase === 'play' || phase === 'title' ? Math.max(0.17, 0.42 - speed / 900) * (moving ? 0.8 : 1) : Infinity;
    player.frameT += dt;
    if (player.frameT >= frameTime) {
      player.frameT = 0;
      player.frame ^= 1;
    }

    for (const p of dust) {
      p.vy += 500 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
    }
    dust = dust.filter((p) => p.life > 0);
    if (shake > 0) shake -= dt;

    if (phase === 'falling') {
      updateFall(dt);
      return;
    }
    if (phase === 'dropping') {
      updateDrop(dt);
      return;
    }
    if (phase !== 'play') return;

    height += (climb * dt) / 40; // ~40px per metre
    maxHeight = Math.max(maxHeight, height);

    const target = (keys.right - keys.left) * 330;
    player.vx += (target - player.vx) * Math.min(1, dt * 14);
    player.x = Math.max(40, Math.min(W - 40, player.x + player.vx * dt));
    player.tilt = (player.vx / 330) * 0.12;
    if (player.hurt > 0) player.hurt -= dt;

    // clip a quickdraw into any bolt the climber passes within reach
    for (const b of bolts) {
      if (b.clipped || b.stripped || b.y < player.y || b.y > player.y + 40) continue;
      if (Math.abs(b.x - player.x) < CLIP_REACH) {
        b.clipped = true;
        b.clipT = 0;
        burst(b.x, b.y + 20, 8, '#eef2f4');
      }
    }

    spawnTimer -= dt;
    if (spawnTimer <= 0) {
      spawnRock();
      // extra simultaneous rocks kick in early and keep ramping
      if (playTime > 15 && Math.random() < Math.min(0.1 + (playTime - 15) / 75, 0.45)) spawnRock();
      if (playTime > 45 && Math.random() < Math.min((playTime - 45) / 100, 0.25)) spawnRock();
      // wider screens get proportionally more rocks so the challenge stays the same
      spawnTimer = (Math.max(0.3, 1.1 - playTime * 0.024) * rand(0.7, 1.2) * BASE_W) / W;
    }
    moveRocks(dt);

    // forgiving elliptical body hitbox
    const bx = player.x;
    const by = player.y + 8;
    const hw = SPRITE_W * 0.3;
    const hh = SPRITE_H * 0.36;
    for (const r of rocks) {
      if (r.hit || r.warn > 0 || player.hurt > 0) continue;
      const dx = (r.x - bx) / (hw + r.r * 0.8);
      const dy = (r.y - by) / (hh + r.r * 0.8);
      if (dx * dx + dy * dy < 1) {
        r.hit = true;
        shake = 0.35;
        burst(r.x, r.y, 18, '#9c8366');
        if (clippedCount() > 0) {
          startFall(); // the rope catches you; a trivia question decides the rest
        } else {
          startDrop(); // nothing to catch you
        }
        return;
      }
    }
    rocks = rocks.filter((r) => {
      if (r.hit) return false;
      if (r.y > H + r.r) {
        burst(r.x, H - 4, 5, '#9c8366');
        return false;
      }
      return true;
    });

    emitHud();
  }

  function moveRocks(dt) {
    for (const r of rocks) {
      if (r.warn > 0) {
        r.warn -= dt;
        continue;
      }
      r.vy += 220 * dt;
      r.y += r.vy * dt;
      r.x += r.vx * dt;
      r.rot += r.vr * dt;
      if (r.x < r.r || r.x > W - r.r) r.vx *= -1;
    }
  }

  // hit with no quickdraw clipped: tumble off the wall for a moment, then game over
  function startDrop() {
    phase = 'dropping';
    keys.left = keys.right = false;
    drop = { t: 0, vy: -180, spin: player.vx >= 0 ? 1 : -1 };
    emitHud();
  }

  function updateDrop(dt) {
    drop.t += dt;
    drop.vy += 1500 * dt;
    player.y += drop.vy * dt;
    player.x = Math.max(40, Math.min(W - 40, player.x + player.vx * 0.4 * dt));
    player.tilt += drop.spin * 5 * dt;
    moveRocks(dt);
    if (drop.t >= DROP_TIME) {
      drop = null;
      phase = 'over';
      emitHud();
    }
  }

  function updateFall(dt) {
    fall.t = Math.min(fall.dur, fall.t + dt);
    const p = fall.t / fall.dur;
    // speed up as you drop, overshoot a little as the rope stretches, then settle
    const e = p < 0.8 ? (p / 0.8) ** 2 * 1.05 : 1.05 - 0.05 * ((p - 0.8) / 0.2);
    const step = (e - fall.done) * fall.dist;
    fall.done = e;
    scrollWorld(-step);
    height = Math.max(0, height - step / 40);
    player.x = lerp(fall.x0, fall.x1, Math.min(1, p * 1.3));
    player.tilt = Math.sin(time * 25) * 0.18 * (1 - p); // flail on the way down
    if (fall.t >= fall.dur) {
      player.tilt = 0;
      fall = null;
      phase = 'quiz';
    }
    emitHud();
  }

  // ---------- drawing ----------
  function polygon(ctx, pts) {
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
  }

  function drawWall(ctx) {
    // seamless vertically-tiling cliff texture
    // positive modulo: the wall can scroll backwards during a fall
    const off = ((wallOffset % TILE_H) + TILE_H) % TILE_H;
    for (let y = off - TILE_H; y < H; y += TILE_H) {
      ctx.drawImage(rockFace, 0, y, W, TILE_H);
    }

    // depth: cliff edges fall away into shadow, sun from the top-left
    const side = ctx.createLinearGradient(0, 0, W, 0);
    side.addColorStop(0, 'rgba(55,42,38,.35)');
    side.addColorStop(Math.min(0.12, 60 / W), 'rgba(55,42,38,0)');
    side.addColorStop(Math.max(0.85, 1 - 72 / W), 'rgba(55,42,38,0)');
    side.addColorStop(1, 'rgba(55,42,38,.4)');
    ctx.fillStyle = side;
    ctx.fillRect(0, 0, W, H);

    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, 'rgba(255,248,240,.15)');
    sky.addColorStop(0.4, 'rgba(255,248,240,0)');
    sky.addColorStop(1, 'rgba(55,42,38,.15)');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);
  }

  // quickdraw swings a little after being clipped, then settles
  const drawAngle = (b) => 0.5 * Math.exp(-3 * b.clipT) * Math.sin(12 * b.clipT);
  const BOLT_SCALE = 1.4; // bolts + quickdraws are drawn at this size
  const HOLE_Y = 5.5 * BOLT_SCALE; // hanger hole, relative to the bolt
  const BINER_Y = 31 * BOLT_SCALE; // bottom carabiner, relative to the hole

  // where the rope runs through a clipped quickdraw's bottom carabiner
  function ropePoint(b) {
    const a = drawAngle(b);
    return [b.x + Math.sin(a) * BINER_Y, b.y + HOLE_Y + Math.cos(a) * BINER_Y];
  }

  function drawRope(ctx) {
    // harness -> each clipped quickdraw (nearest first) -> belayer below
    const pts = [[player.x, player.y + 18]];
    for (const b of bolts.filter((b) => b.clipped).sort((p, q) => p.y - q.y)) pts.push(ropePoint(b));
    const last = pts[pts.length - 1];
    if (last[1] < H + 40) pts.push([W / 2, H + 40]);

    const sway = Math.sin(time * 3) * 10 - player.vx * 0.08;
    ctx.strokeStyle = '#f08a24';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(...pts[0]);
    for (let i = 1; i < pts.length; i++) {
      const [x0, y0] = pts[i - 1];
      const [x1, y1] = pts[i];
      // first segment sways with the climber; the rest just sag a bit
      const bend = i === 1 ? sway : 6;
      ctx.quadraticCurveTo((x0 + x1) / 2 + bend, (y0 + y1) / 2 + 4, x1, y1);
    }
    ctx.stroke();
  }

  function drawBolt(ctx, b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.scale(BOLT_SCALE, BOLT_SCALE);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#3e3431';
    ctx.fillStyle = '#c9ced3';
    ctx.beginPath();
    ctx.roundRect(-6, -7, 12, 17, 5);
    ctx.fill();
    ctx.stroke();
    // bolt head: metal, a touch darker than the hanger, with a little shine
    ctx.fillStyle = '#a4abb1';
    ctx.beginPath();
    ctx.arc(0, -1.5, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.strokeStyle = '#eef1f3';
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -1.5, 1.7, Math.PI * 1.05, Math.PI * 1.55);
    ctx.stroke();
    ctx.fillStyle = '#3e3431';
    ctx.beginPath();
    ctx.ellipse(0, 5.5, 2.6, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function carabiner(ctx, cy, rx, ry, color) {
    ctx.beginPath();
    ctx.ellipse(0, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#3e3431';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }

  function drawQuickdraw(ctx, b) {
    ctx.save();
    ctx.translate(b.x, b.y + HOLE_Y);
    ctx.rotate(-drawAngle(b));
    ctx.scale(BOLT_SCALE, BOLT_SCALE);
    carabiner(ctx, 6, 4, 7, '#c0c6cc'); // top biner in the bolt hanger
    ctx.fillStyle = '#fbaac8'; // sling, pink
    ctx.strokeStyle = '#3e3431';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-3.5, 11, 7, 15, 3);
    ctx.fill();
    ctx.stroke();
    carabiner(ctx, 31, 5, 7.5, '#e0b84f'); // rope biner
    ctx.restore();
  }

  function drawPlayer(ctx) {
    const img = frames[player.frame];
    if (!img || !img.complete) return;
    if (player.hurt > 0 && Math.floor(player.hurt * 12) % 2 === 0) return; // blink while invulnerable
    const bob = player.frame ? -3 : 0;
    ctx.save();
    ctx.translate(player.x, player.y + bob);
    ctx.rotate(player.tilt);
    ctx.drawImage(img, -SPRITE_W / 2, -SPRITE_H / 2, SPRITE_W, SPRITE_H);
    ctx.restore();
  }

  function drawRock(ctx, r) {
    if (r.warn > 0) {
      const a = 0.5 + 0.5 * Math.sin(time * 30);
      ctx.save();
      ctx.globalAlpha = 0.5 + a * 0.5;
      ctx.fillStyle = '#d6452f';
      ctx.beginPath();
      ctx.moveTo(r.x, 34);
      ctx.lineTo(r.x - 12, 12);
      ctx.lineTo(r.x + 12, 12);
      ctx.closePath();
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = INK;
      ctx.stroke();
      ctx.restore();
      return;
    }
    ctx.fillStyle = 'rgba(60,45,40,.3)';
    ctx.beginPath();
    ctx.ellipse(r.x + 8, r.y + 10, r.r, r.r * 0.8, 0, 0, 7);
    ctx.fill();

    ctx.save();
    ctx.translate(r.x, r.y);
    ctx.rotate(r.rot);
    // flat-shaded like the cliff, but darker so it stands out against it
    polygon(ctx, r.pts);
    ctx.fillStyle = r.shade > 1 ? '#7d6e6a' : '#766864';
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#5f524f'; // shaded side facet
    ctx.beginPath();
    ctx.moveTo(r.r * 0.15, -r.r * 1.2);
    ctx.lineTo(r.r * 1.2, -r.r * 1.2);
    ctx.lineTo(r.r * 1.2, r.r * 1.2);
    ctx.lineTo(-r.r * 0.1, r.r * 1.2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#968884'; // lit top-left facet
    ctx.beginPath();
    ctx.moveTo(-r.r * 1.2, -r.r * 1.2);
    ctx.lineTo(r.r * 0.1, -r.r * 1.2);
    ctx.lineTo(-r.r * 1.2, r.r * 0.05);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    polygon(ctx, r.pts);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#3e3431';
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();
  }

  function draw(ctx) {
    ctx.save();
    if (shake > 0) ctx.translate(rand(-6, 6) * shake * 3, rand(-6, 6) * shake * 3);
    drawWall(ctx);
    for (const b of bolts) drawBolt(ctx, b);
    drawRope(ctx);
    for (const b of bolts) if (b.clipped) drawQuickdraw(ctx, b);
    drawPlayer(ctx);
    for (const r of rocks) drawRock(ctx, r);
    for (const p of dust) {
      ctx.globalAlpha = Math.max(0, p.life * 1.5);
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.s, p.s);
    }
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  return {
    start,
    setKey,
    setWidth,
    answerQuiz,
    update,
    draw,
    get phase() {
      return phase;
    },
    // real seconds spent climbing this run (drives trivia difficulty)
    get playSeconds() {
      return playTime / DIFFICULTY_RAMP;
    },
  };
}

