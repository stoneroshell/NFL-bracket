import type { ConferenceChampionshipGame } from './types'

/**
 * Generates Super Bowl matchup from AFC and NFC Conference Championship winners.
 */
export function generateSuperBowl(
  afcChampionship: ConferenceChampionshipGame,
  nfcChampionship: ConferenceChampionshipGame
): { afcSeed: number; nfcSeed: number; winner: null } {
  return {
    afcSeed: afcChampionship.winner!,
    nfcSeed: nfcChampionship.winner!,
    winner: null,
  }
}
