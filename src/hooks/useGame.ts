'use client';

import { useEffect, useState } from 'react';
import { getResult, OPTIONS, type Choice, type Result } from '@/lib/game';

export function useGame() {
  const [score, setScore] = useState(12);
  const [player, setPlayer] = useState<Choice | null>(null);
  const [house, setHouse] = useState<Choice | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (round === 0) return;

    const timer = setTimeout(() => setRevealed(true), 800);
    return () => clearTimeout(timer);
  }, [round]);

  function play(choice: Choice) {
    const houseChoice = OPTIONS[Math.floor(Math.random() * OPTIONS.length)];
    const outcome = getResult(choice, houseChoice);

    setPlayer(choice);
    setHouse(houseChoice);
    setResult(outcome);
    setRevealed(false);
    setRound((current) => current + 1);
    setScore((current) =>
      outcome === 'win' ? current + 1 : outcome === 'lose' ? current - 1 : current
    );
  }

  function reset() {
    setPlayer(null);
    setHouse(null);
    setResult(null);
    setRevealed(false);
  }

  return { score, player, house, result, revealed, play, reset };
}
