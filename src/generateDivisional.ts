import type { WildCardWinners } from './types'

/**
 * Generates Divisional round matchups from Wild Card winners.
 * 1 seed + 3 WC winners, sorted by seed. Highest plays lowest, middle two play each other.
 */
export function generateDivisionalMatchups(
  wildCard: WildCardWinners
): { highSeed: number; lowSeed: number; winner: null }[] {
  const seeds = [
    1,
    wildCard['2v7']!,
    wildCard['3v6']!,
    wildCard['4v5']!,
  ].sort((a, b) => a - b)

  return [
    { highSeed: seeds[0], lowSeed: seeds[3], winner: null },
    { highSeed: seeds[1], lowSeed: seeds[2], winner: null },
  ]
}
