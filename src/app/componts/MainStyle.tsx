'use client';

import Image from 'next/image';
import { MESSAGES, type Choice } from '@/lib/game';
import { useGame } from '@/hooks/useGame';
import Paper from './Paper';
import Rock from './Rock';
import Rules from './Rules';
import Scissor from './Scissor';

const CIRCLES = { rock: Rock, paper: Paper, scissor: Scissor };

const GLOW: Record<Choice, string> = {
  rock: 'shadow-[0_0_60px_12px_hsl(349,71%,52%,0.6)]',
  paper: 'shadow-[0_0_60px_12px_hsl(230,89%,62%,0.6)]',
  scissor: 'shadow-[0_0_60px_12px_hsl(39,89%,49%,0.6)]',
};

const TRIANGLE_LINES = [
  { x1: 20, y1: 22, x2: 80, y2: 22 },
  { x1: 20, y1: 22, x2: 50, y2: 78 },
  { x1: 80, y1: 22, x2: 50, y2: 78 },
];

export default function MainStyle() {
  const { score, player, house, result, revealed, play, reset } = useGame();

  const PlayerCircle = player ? CIRCLES[player] : null;
  const HouseCircle = house ? CIRCLES[house] : null;

  return (
    <main className="flex min-h-screen w-full flex-col items-center bg-[radial-gradient(circle_at_top,hsl(214,47%,23%),hsl(237,48%,15%))] px-6 pt-8 md:pt-12">
      <header className="flex w-full max-w-[900px] items-center justify-between">
        <div className="flex w-full items-center justify-between gap-6 rounded-xl border-2 border-white/30 px-5 py-4 md:rounded-2xl md:px-8 md:py-5">
          <Image
            src="/images/logo.svg"
            alt="Rock Paper Scissors"
            width={162}
            height={99}
            priority
            className="h-12 w-auto md:h-20"
          />

          <div className="flex flex-col items-center rounded-lg bg-white px-7 py-2 md:rounded-xl md:px-11 md:py-3">
            <span className="text-[10px] font-semibold tracking-[0.2em] text-[hsl(229,25%,31%)] md:text-sm">
              SCORE
            </span>
            <span className="text-3xl font-bold leading-none text-[hsl(229,25%,31%)] md:text-5xl">
              {score}
            </span>
          </div>
        </div>
      </header>

      {player === null ? (
        <div className="relative mt-20 aspect-square w-full max-w-[420px] md:mt-24">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
          >
            {TRIANGLE_LINES.map((line, index) => (
              <line
                key={index}
                {...line}
                stroke="hsl(214, 47%, 35%)"
                strokeOpacity={0.4}
                strokeWidth={12}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>

          <div className="absolute left-[20%] top-[22%] -translate-x-1/2 -translate-y-1/2">
            <button type="button" onClick={() => play('paper')} aria-label="Paper">
              <Paper />
            </button>
          </div>
          <div className="absolute left-[80%] top-[22%] -translate-x-1/2 -translate-y-1/2">
            <button type="button" onClick={() => play('scissor')} aria-label="Scissors">
              <Scissor />
            </button>
          </div>
          <div className="absolute left-1/2 top-[78%] -translate-x-1/2 -translate-y-1/2">
            <button type="button" onClick={() => play('rock')} aria-label="Rock">
              <Rock />
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-16 flex w-full max-w-[900px] flex-col items-center gap-8 md:mt-20 md:flex-row md:justify-between md:gap-6">
          <div className="flex flex-col items-center gap-5 md:gap-8">
            <span className="text-xs font-semibold tracking-[0.2em] text-white/90 md:text-base">
              YOU PICKED
            </span>
            <div
              className={`rounded-full transition-shadow duration-500 ${
                revealed && result === 'win' && player ? GLOW[player] : ''
              }`}
            >
              {PlayerCircle && <PlayerCircle />}
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <span className="text-4xl font-bold tracking-wide text-white md:text-5xl">
              {revealed && result ? MESSAGES[result] : ''}
            </span>
            {revealed && result && (
              <button
                type="button"
                onClick={reset}
                className="rounded-lg border-2 border-white/30 px-6 py-2 text-xs font-semibold tracking-[0.2em] text-white transition-colors duration-200 hover:bg-white/10 md:px-8 md:text-sm"
              >
                PLAY AGAIN
              </button>
            )}
          </div>

          <div className="flex flex-col items-center gap-5 md:gap-8">
            <span className="text-xs font-semibold tracking-[0.2em] text-white/90 md:text-base">
              HOUSE PICKED
            </span>
            <div
              className={`rounded-full transition-shadow duration-500 ${
                revealed && result === 'lose' && house ? GLOW[house] : ''
              }`}
            >
              {revealed && HouseCircle ? (
                <HouseCircle />
              ) : (
                <div className="h-32 w-32 rounded-full bg-[hsl(237,48%,15%)] md:h-40 md:w-40" />
              )}
            </div>
          </div>
        </div>
      )}

      <Rules />
    </main>
  );
}
