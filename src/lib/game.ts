export type Choice = 'rock' | 'paper' | 'scissor';
export type Result = 'win' | 'lose' | 'draw';

export const OPTIONS: Choice[] = ['rock', 'paper', 'scissor'];

export const MESSAGES: Record<Result, string> = {
  win: 'YOU WIN',
  lose: 'YOU LOSE',
  draw: 'DRAW',
};

export function getResult(player: Choice, house: Choice): Result {
  if (player === house) return 'draw';

  const wins =
    (player === 'rock' && house === 'scissor') ||
    (player === 'scissor' && house === 'paper') ||
    (player === 'paper' && house === 'rock');

  return wins ? 'win' : 'lose';
}
