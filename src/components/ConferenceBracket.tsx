import type { Team } from '../types'
import type {
  Conference,
  ConferenceChampionshipGame,
  DivisionalGame,
  WildCardMatchup,
} from '../types'
import { WildCardMatchup as WildCardMatchupComponent } from './WildCardMatchup'
import { DivisionalMatchup } from './DivisionalMatchup'

const MATCHUPS: { matchup: WildCardMatchup; highSeed: number; lowSeed: number }[] = [
  { matchup: '2v7', highSeed: 2, lowSeed: 7 },
  { matchup: '3v6', highSeed: 3, lowSeed: 6 },
  { matchup: '4v5', highSeed: 4, lowSeed: 5 },
]

interface ConferenceBracketProps {
  teams: Team[]
  conference: Conference
  wildCardWinners: Record<WildCardMatchup, number | null>
  wildCardLocked: boolean
  divisional: DivisionalGame[]
  divisionalLocked: boolean
  conferenceChampionship: ConferenceChampionshipGame | null
  conferenceLocked: boolean
  onSelectWildCardWinner: (matchup: WildCardMatchup, winnerSeed: number) => void
  onSelectDivisionalWinner: (gameIndex: number, winnerSeed: number) => void
  onSelectConferenceWinner: (winnerSeed: number) => void
}

export function ConferenceBracket({
  teams,
  conference,
  wildCardWinners,
  wildCardLocked,
  divisional,
  divisionalLocked,
  conferenceChampionship,
  conferenceLocked,
  onSelectWildCardWinner,
  onSelectDivisionalWinner,
  onSelectConferenceWinner,
}: ConferenceBracketProps) {
  const getTeam = (seed: number) => teams.find((t) => t.seed === seed)!
  const byeTeam = getTeam(1)

  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      <h2 className="text-lg font-semibold mb-4 uppercase">{conference}</h2>
      <div className="space-y-4">
        <div className="flex items-center gap-2 p-2 bg-gray-50 rounded text-sm text-gray-600">
          <span className="font-medium">1. {byeTeam.name}</span>
          <span className="text-xs">(Bye)</span>
        </div>
        <div className={wildCardLocked ? 'opacity-75' : ''}>
          <h3 className="text-sm font-medium text-gray-600 mb-2 flex items-center gap-1">
            Wild Card
            {wildCardLocked && <span className="text-xs" title="Locked">🔒</span>}
          </h3>
          <div className="flex flex-col gap-3">
            {MATCHUPS.map(({ matchup, highSeed, lowSeed }) => (
              <WildCardMatchupComponent
                key={matchup}
                highSeed={getTeam(highSeed)}
                lowSeed={getTeam(lowSeed)}
                matchup={matchup}
                selectedWinner={wildCardWinners[matchup]}
                onSelectWinner={(seed) => onSelectWildCardWinner(matchup, seed)}
                disabled={wildCardLocked}
              />
            ))}
          </div>
        </div>
        {wildCardLocked && divisional.length > 0 && (
          <div className={divisionalLocked ? 'opacity-75' : ''}>
            <h3 className="text-sm font-medium text-gray-600 mb-2 flex items-center gap-1">
              Divisional
              {divisionalLocked && <span className="text-xs" title="Locked">🔒</span>}
            </h3>
            <div className="flex flex-col gap-3">
              {divisional.map((game, i) => (
                <DivisionalMatchup
                  key={i}
                  highSeed={getTeam(game.highSeed)}
                  lowSeed={getTeam(game.lowSeed)}
                  selectedWinner={game.winner}
                  onSelectWinner={(seed) => onSelectDivisionalWinner(i, seed)}
                  disabled={divisionalLocked}
                />
              ))}
            </div>
          </div>
        )}
        {divisionalLocked && conferenceChampionship && (
          <div className={conferenceLocked ? 'opacity-75' : ''}>
            <h3 className="text-sm font-medium text-gray-600 mb-2 flex items-center gap-1">
              Conference Championship
              {conferenceLocked && <span className="text-xs" title="Locked">🔒</span>}
            </h3>
            <div className="flex flex-col gap-3">
              <DivisionalMatchup
                highSeed={getTeam(conferenceChampionship.highSeed)}
                lowSeed={getTeam(conferenceChampionship.lowSeed)}
                selectedWinner={conferenceChampionship.winner}
                onSelectWinner={onSelectConferenceWinner}
                disabled={conferenceLocked}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
