import type { Team } from '../types'
import type { WildCardMatchup } from '../types'

interface WildCardMatchupProps {
  highSeed: Team
  lowSeed: Team
  matchup: WildCardMatchup
  selectedWinner: number | null
  onSelectWinner: (seed: number) => void
  disabled?: boolean
}

function TeamButton({
  team,
  isSelected,
  onClick,
  disabled,
}: {
  team: Team
  isSelected: boolean
  onClick: () => void
  disabled?: boolean
}) {
  const style = isSelected
    ? { backgroundColor: team.primaryColor, color: 'white' }
    : undefined
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={`w-full text-left px-2 py-1 rounded text-sm ${
        isSelected ? '' : 'bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed'
      }`}
    >
      {team.seed}. {team.name}
    </button>
  )
}

export function WildCardMatchup({
  highSeed,
  lowSeed,
  selectedWinner,
  onSelectWinner,
  disabled = false,
}: WildCardMatchupProps) {
  return (
    <div className="border rounded p-2 space-y-1 min-w-[180px]">
      <TeamButton
        team={highSeed}
        isSelected={selectedWinner === highSeed.seed}
        onClick={() => onSelectWinner(highSeed.seed)}
        disabled={disabled}
      />
      <TeamButton
        team={lowSeed}
        isSelected={selectedWinner === lowSeed.seed}
        onClick={() => onSelectWinner(lowSeed.seed)}
        disabled={disabled}
      />
    </div>
  )
}
