export type Conference = 'afc' | 'nfc'

export type WildCardMatchup = '2v7' | '3v6' | '4v5'

export interface Team {
  seed: number
  name: string
  primaryColor: string
}

export interface WildCardWinners {
  '2v7': number | null
  '3v6': number | null
  '4v5': number | null
}

export interface DivisionalGame {
  highSeed: number
  lowSeed: number
  winner: number | null
}

export interface ConferenceChampionshipGame {
  highSeed: number
  lowSeed: number
  winner: number | null
}

export interface SuperBowlGame {
  afcSeed: number
  nfcSeed: number
  winner: number | null
}

export interface ConferenceState {
  wildCard: WildCardWinners
  wildCardLocked: boolean
  divisional: DivisionalGame[]
  divisionalLocked: boolean
  conferenceChampionship: ConferenceChampionshipGame | null
  conferenceLocked: boolean
}

export interface BracketState {
  afc: ConferenceState
  nfc: ConferenceState
  superBowl: SuperBowlGame | null
  superBowlLocked: boolean
}
