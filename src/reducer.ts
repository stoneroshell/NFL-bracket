import type {
  BracketState,
  Conference,
  DivisionalGame,
  WildCardMatchup,
} from './types'
import { generateDivisionalMatchups } from './generateDivisional'
import { generateConferenceChampionship } from './generateConferenceChampionship'
import { generateSuperBowl } from './generateSuperBowl'

const initialWildCard = {
  '2v7': null as number | null,
  '3v6': null as number | null,
  '4v5': null as number | null,
}

const initialConference = {
  wildCard: { ...initialWildCard },
  wildCardLocked: false,
  divisional: [] as DivisionalGame[],
  divisionalLocked: false,
  conferenceChampionship: null as { highSeed: number; lowSeed: number; winner: null } | null,
  conferenceLocked: false,
}

export const initialState: BracketState = {
  afc: { ...initialConference },
  nfc: { ...initialConference },
  superBowl: null,
  superBowlLocked: false,
}

export type BracketAction =
  | {
      type: 'SELECT_WILD_CARD_WINNER'
      conference: Conference
      matchup: WildCardMatchup
      winnerSeed: number
    }
  | { type: 'LOCK_WILD_CARD' }
  | {
      type: 'SELECT_DIVISIONAL_WINNER'
      conference: Conference
      gameIndex: number
      winnerSeed: number
    }
  | { type: 'LOCK_DIVISIONAL' }
  | {
      type: 'SELECT_CONFERENCE_WINNER'
      conference: Conference
      winnerSeed: number
    }
  | { type: 'LOCK_CONFERENCE' }
  | { type: 'SELECT_SUPER_BOWL_WINNER'; winnerSeed: number }
  | { type: 'LOCK_SUPER_BOWL' }
  | { type: 'RESET_BRACKET' }

export function bracketReducer(
  state: BracketState,
  action: BracketAction
): BracketState {
  switch (action.type) {
    case 'SELECT_WILD_CARD_WINNER': {
      if (state[action.conference].wildCardLocked) return state
      return {
        ...state,
        [action.conference]: {
          ...state[action.conference],
          wildCard: {
            ...state[action.conference].wildCard,
            [action.matchup]: action.winnerSeed,
          },
        },
      }
    }

    case 'LOCK_WILD_CARD': {
      const afc = state.afc
      const nfc = state.nfc
      const allFilled =
        afc.wildCard['2v7'] != null &&
        afc.wildCard['3v6'] != null &&
        afc.wildCard['4v5'] != null &&
        nfc.wildCard['2v7'] != null &&
        nfc.wildCard['3v6'] != null &&
        nfc.wildCard['4v5'] != null
      if (!allFilled) return state

      return {
        ...state,
        afc: {
          ...afc,
          wildCardLocked: true,
          divisional: generateDivisionalMatchups(afc.wildCard),
        },
        nfc: {
          ...nfc,
          wildCardLocked: true,
          divisional: generateDivisionalMatchups(nfc.wildCard),
        },
      }
    }

    case 'SELECT_DIVISIONAL_WINNER': {
      const conf = state[action.conference]
      if (conf.divisionalLocked || conf.divisional.length === 0) return state
      const newDivisional = [...conf.divisional]
      newDivisional[action.gameIndex] = {
        ...newDivisional[action.gameIndex],
        winner: action.winnerSeed,
      }
      return {
        ...state,
        [action.conference]: {
          ...conf,
          divisional: newDivisional,
        },
      }
    }

    case 'LOCK_DIVISIONAL': {
      const afc = state.afc
      const nfc = state.nfc
      const allDivisionalFilled =
        afc.divisional.length === 2 &&
        nfc.divisional.length === 2 &&
        afc.divisional.every((g) => g.winner != null) &&
        nfc.divisional.every((g) => g.winner != null)
      if (!allDivisionalFilled) return state

      return {
        ...state,
        afc: {
          ...afc,
          divisionalLocked: true,
          conferenceChampionship: generateConferenceChampionship(afc.divisional),
        },
        nfc: {
          ...nfc,
          divisionalLocked: true,
          conferenceChampionship: generateConferenceChampionship(nfc.divisional),
        },
      }
    }

    case 'SELECT_CONFERENCE_WINNER': {
      const conf = state[action.conference]
      if (conf.conferenceLocked || conf.conferenceChampionship == null) return state
      return {
        ...state,
        [action.conference]: {
          ...conf,
          conferenceChampionship: {
            ...conf.conferenceChampionship,
            winner: action.winnerSeed,
          },
        },
      }
    }

    case 'LOCK_CONFERENCE': {
      const afc = state.afc
      const nfc = state.nfc
      const allConferenceFilled =
        afc.conferenceChampionship?.winner != null &&
        nfc.conferenceChampionship?.winner != null
      if (!allConferenceFilled) return state

      return {
        ...state,
        afc: { ...afc, conferenceLocked: true },
        nfc: { ...nfc, conferenceLocked: true },
        superBowl: generateSuperBowl(afc.conferenceChampionship!, nfc.conferenceChampionship!),
      }
    }

    case 'SELECT_SUPER_BOWL_WINNER': {
      if (state.superBowl == null || state.superBowlLocked) return state
      return {
        ...state,
        superBowl: {
          ...state.superBowl,
          winner: action.winnerSeed,
        },
      }
    }

    case 'LOCK_SUPER_BOWL': {
      if (state.superBowl?.winner == null) return state
      return {
        ...state,
        superBowlLocked: true,
      }
    }

    case 'RESET_BRACKET':
      return initialState

    default:
      return state
  }
}
