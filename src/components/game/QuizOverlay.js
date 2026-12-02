'use client';

import { useEffect, useRef, useState } from 'react';
import { isTypedAnswerCorrect } from './engine/trivia';

const LEVEL_NAMES = { 1: 'Easy', 2: 'Medium', 3: 'Hard', 4: 'Very hard' };

/**
 * Shown after the rope catches a fall. Get it right and you unclip that
 * quickdraw and carry on climbing; get it wrong and it rips out, dropping you
 * to the next quickdraw down (or off the wall if it was your last one).
 *
 * Questions are either multiple choice (`wrong` decoys) or typed (`accept` list).
 */
export default function QuizOverlay({ question, catchesLeft, onDone }) {
  const typed = Array.isArray(question.accept);
  // shuffled once per question (the overlay is keyed by question)
  const [options] = useState(() => {
    if (typed) return [];
    const all = [question.answer, ...question.wrong];
    for (let i = all.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [all[i], all[j]] = [all[j], all[i]];
    }
    return all;
  });

  const [chosen, setChosen] = useState(null); // multiple choice pick
  const [text, setText] = useState(''); // typed answer
  const [result, setResult] = useState(null); // null until answered, then true/false
  const answered = result !== null;
  const lastDraw = catchesLeft <= 1; // a wrong answer with this one gone means nothing catches you
  const inputRef = useRef(null);

  useEffect(() => {
    if (typed) inputRef.current?.focus();
  }, [typed]);

  const pick = (opt) => {
    if (answered) return;
    setChosen(opt);
    setResult(opt === question.answer);
  };

  const submitTyped = (e) => {
    e.preventDefault();
    if (answered || !text.trim()) return;
    setResult(isTypedAnswerCorrect(question, text));
  };

  // keyboard: 1-4 to pick (multiple choice), Space / Enter to carry on
  useEffect(() => {
    const onKey = (e) => {
      if (!answered) {
        if (typed) return; // let the text box have the keys
        const n = Number(e.key);
        if (n >= 1 && n <= options.length) pick(options[n - 1]);
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        onDone(result);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <div className="overlay">
      <div className="card quiz">
        <h1>Caught!</h1>
        <p className="quiz-sub">Right: unclip and climb on. Wrong: this quickdraw rips.</p>
        {LEVEL_NAMES[question.level] && (
          <span className={`quiz-level level-${question.level}`}>{LEVEL_NAMES[question.level]}</span>
        )}
        <p className="quiz-q">{question.q}</p>

        {typed ? (
          <form className="quiz-typed" onSubmit={submitTyped}>
            <input
              ref={inputRef}
              className={`quiz-input ${answered ? (result ? 'right' : 'wrong') : ''}`}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.stopPropagation()} // don't steer the climber while typing
              onKeyUp={(e) => e.stopPropagation()}
              disabled={answered}
              placeholder="Type your answer"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              aria-label="Your answer"
            />
            {!answered && (
              <button className="start-btn quiz-submit" type="submit" disabled={!text.trim()}>
                Answer
              </button>
            )}
          </form>
        ) : (
          <div className="quiz-options">
            {options.map((opt, i) => {
              let state = '';
              if (answered && opt === question.answer) state = 'right';
              else if (answered && opt === chosen) state = 'wrong';
              return (
                <button key={opt} className={`quiz-opt ${state}`} disabled={answered} onClick={() => pick(opt)}>
                  <span className="quiz-num">{i + 1}</span>
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {answered && (
          <>
            <p className={`quiz-result ${result ? 'right' : 'wrong'}`}>
              {result
                ? 'Correct! You unclip and keep climbing.'
                : lastDraw
                  ? 'Wrong! That was your last quickdraw…'
                  : 'Wrong! The quickdraw rips and you fall to the next one.'}
            </p>
            {typed && !result && <p className="quiz-answer">The answer was: {question.answer}</p>}
            <button className="start-btn" onClick={() => onDone(result)} autoFocus>
              {result ? 'Keep climbing' : lastDraw ? 'Fall' : 'Fall to the next quickdraw'}
            </button>
          </>
        )}
        <p className="hint">
          {catchesLeft} {catchesLeft === 1 ? 'quickdraw' : 'quickdraws'} clipped
        </p>
      </div>
    </div>
  );
}
