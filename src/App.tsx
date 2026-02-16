import { useReducer } from 'react'
import { bracketReducer, initialState } from './reducer'
import { AFC_TEAMS, NFC_TEAMS } from './data'
import { ConferenceBracket } from './components/ConferenceBracket'
import { DivisionalMatchup } from './components/DivisionalMatchup'
import type { Conference, WildCardMatchup } from './types'

function allWildCardFilled(state: { afc: { wildCard: { '2v7': number | null; '3v6': number | null; '4v5': number | null } }; nfc: { wildCard: { '2v7': number | null; '3v6': number | null; '4v5': number | null } } }) {
  const keys = ['2v7', '3v6', '4v5'] as const
  return (
    keys.every((k) => state.afc.wildCard[k] != null) &&
    keys.every((k) => state.nfc.wildCard[k] != null)
  )
}

function allDivisionalFilled(state: { afc: { divisional: { winner: number | null }[] }; nfc: { divisional: { winner: number | null }[] } }) {
  return (
    state.afc.divisional.length === 2 &&
    state.nfc.divisional.length === 2 &&
    state.afc.divisional.every((g) => g.winner != null) &&
    state.nfc.divisional.every((g) => g.winner != null)
  )
}

function allConferenceFilled(state: { afc: { conferenceChampionship: { winner: number | null } | null }; nfc: { conferenceChampionship: { winner: number | null } | null } }) {
  return (
    state.afc.conferenceChampionship?.winner != null &&
    state.nfc.conferenceChampionship?.winner != null
  )
}

function App() {
  const [state, dispatch] = useReducer(bracketReducer, initialState)
  const canLockWildCard = allWildCardFilled(state)
  const canLockDivisional = allDivisionalFilled(state)
  const canLockConference = allConferenceFilled(state)
  const canLockSuperBowl = state.superBowl?.winner != null

  const championTeam =
    state.superBowlLocked && state.superBowl?.winner != null
      ? state.superBowl.winner === state.superBowl.afcSeed
        ? AFC_TEAMS.find((t) => t.seed === state.superBowl!.afcSeed)
        : NFC_TEAMS.find((t) => t.seed === state.superBowl!.nfcSeed)
      : null

  const handleSelectWildCardWinner = (conference: Conference) => (
    matchup: WildCardMatchup,
    winnerSeed: number
  ) => {
    dispatch({ type: 'SELECT_WILD_CARD_WINNER', conference, matchup, winnerSeed })
  }

  const handleSelectDivisionalWinner = (conference: Conference) => (
    gameIndex: number,
    winnerSeed: number
  ) => {
    dispatch({ type: 'SELECT_DIVISIONAL_WINNER', conference, gameIndex, winnerSeed })
  }

  const handleSelectConferenceWinner = (conference: Conference) => (winnerSeed: number) => {
    dispatch({ type: 'SELECT_CONFERENCE_WINNER', conference, winnerSeed })
  }

  const handleSelectSuperBowlWinner = (winnerSeed: number) => {
    dispatch({ type: 'SELECT_SUPER_BOWL_WINNER', winnerSeed })
  }

  const handleReset = () => {
    if (window.confirm('Reset the entire bracket? All progress will be lost.')) {
      dispatch({ type: 'RESET_BRACKET' })
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={handleReset}
          className="px-4 py-2 rounded font-medium bg-red-600 text-white hover:bg-red-700 border border-red-700"
        >
          Reset Bracket
        </button>
      </div>
      {championTeam && (
        <div
          className="mb-6 p-5 rounded-lg border-4 text-center max-w-2xl mx-auto shadow-lg"
          style={{
            backgroundColor: championTeam.primaryColor,
            borderColor: championTeam.primaryColor,
            color: 'white',
          }}
        >
          <p className="text-2xl font-bold">🏆 {championTeam.name} Win the Super Bowl!</p>
        </div>
      )}
      <h1 className="text-2xl font-bold mb-6 text-center">
        2025 NFL Playoff Bracket
      </h1>
      <div className="flex flex-wrap justify-center gap-8">
        <ConferenceBracket
          teams={AFC_TEAMS}
          conference="afc"
          wildCardWinners={state.afc.wildCard}
          wildCardLocked={state.afc.wildCardLocked}
          divisional={state.afc.divisional}
          divisionalLocked={state.afc.divisionalLocked}
          conferenceChampionship={state.afc.conferenceChampionship}
          conferenceLocked={state.afc.conferenceLocked}
          onSelectWildCardWinner={handleSelectWildCardWinner('afc')}
          onSelectDivisionalWinner={handleSelectDivisionalWinner('afc')}
          onSelectConferenceWinner={handleSelectConferenceWinner('afc')}
        />
        <ConferenceBracket
          teams={NFC_TEAMS}
          conference="nfc"
          wildCardWinners={state.nfc.wildCard}
          wildCardLocked={state.nfc.wildCardLocked}
          divisional={state.nfc.divisional}
          divisionalLocked={state.nfc.divisionalLocked}
          conferenceChampionship={state.nfc.conferenceChampionship}
          conferenceLocked={state.nfc.conferenceLocked}
          onSelectWildCardWinner={handleSelectWildCardWinner('nfc')}
          onSelectDivisionalWinner={handleSelectDivisionalWinner('nfc')}
          onSelectConferenceWinner={handleSelectConferenceWinner('nfc')}
        />
      </div>
      <div className="flex justify-center gap-4 mt-6">
        {!state.afc.wildCardLocked ? (
          <button
            type="button"
            onClick={() => dispatch({ type: 'LOCK_WILD_CARD' })}
            disabled={!canLockWildCard}
            className="px-4 py-2 rounded font-medium bg-blue-600 text-white disabled:bg-gray-300 disabled:cursor-not-allowed hover:enabled:bg-blue-700"
          >
            Lock Wild Card
          </button>
        ) : !state.afc.divisionalLocked ? (
          <button
            type="button"
            onClick={() => dispatch({ type: 'LOCK_DIVISIONAL' })}
            disabled={!canLockDivisional}
            className="px-4 py-2 rounded font-medium bg-blue-600 text-white disabled:bg-gray-300 disabled:cursor-not-allowed hover:enabled:bg-blue-700"
          >
            Lock Divisional Round
          </button>
        ) : !state.afc.conferenceLocked ? (
          <button
            type="button"
            onClick={() => dispatch({ type: 'LOCK_CONFERENCE' })}
            disabled={!canLockConference}
            className="px-4 py-2 rounded font-medium bg-blue-600 text-white disabled:bg-gray-300 disabled:cursor-not-allowed hover:enabled:bg-blue-700"
          >
            Lock Conference Round
          </button>
        ) : state.superBowl && !state.superBowlLocked ? (
          <button
            type="button"
            onClick={() => dispatch({ type: 'LOCK_SUPER_BOWL' })}
            disabled={!canLockSuperBowl}
            className="px-4 py-2 rounded font-medium bg-blue-600 text-white disabled:bg-gray-300 disabled:cursor-not-allowed hover:enabled:bg-blue-700"
          >
            Lock Super Bowl Round
          </button>
        ) : null}
      </div>
      {state.superBowl && (
        <div
          className={`mt-8 max-w-md mx-auto border rounded-lg p-4 bg-white shadow-sm ${
            state.superBowlLocked ? 'opacity-75' : ''
          }`}
        >
          <h2 className="text-lg font-semibold mb-4 text-center flex items-center justify-center gap-2">
            Super Bowl
            {state.superBowlLocked && (
              <span className="text-gray-500 text-sm" title="Locked">🔒</span>
            )}
          </h2>
          <DivisionalMatchup
            highSeed={AFC_TEAMS.find((t) => t.seed === state.superBowl!.afcSeed)!}
            lowSeed={NFC_TEAMS.find((t) => t.seed === state.superBowl!.nfcSeed)!}
            selectedWinner={state.superBowl.winner}
            onSelectWinner={handleSelectSuperBowlWinner}
            disabled={state.superBowlLocked}
          />
        </div>
      )}
    </div>
  )
}

export default App
