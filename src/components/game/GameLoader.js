'use client';

import dynamic from 'next/dynamic';

// The game uses canvas, window and localStorage, so render it only in the browser.
const ClimbingGame = dynamic(() => import('./ClimbingGame'), { ssr: false });

export default function GameLoader() {
  return <ClimbingGame />;
}
