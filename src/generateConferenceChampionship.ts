import type { DivisionalGame } from './types'

/**
 * Generates Conference Championship matchup from Divisional winners.
 * Takes the two Divisional game winners; higher seed is highSeed, lower is lowSeed.
 */
export function generateConferenceChampionship(
  divisional: DivisionalGame[]
): { highSeed: number; lowSeed: number; winner: null } {
  const [winner1, winner2] = [divisional[0].winner!, divisional[1].winner!]
  const [highSeed, lowSeed] =
    winner1 < winner2 ? [winner1, winner2] : [winner2, winner1]
  return { highSeed, lowSeed, winner: null }
}
