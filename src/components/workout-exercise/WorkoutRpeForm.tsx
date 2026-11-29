import type { Rpe, WorkoutSet } from "../../domain/types"

export const WorkoutRpeForm = ({saving, initValue, onSelect}: {
  initValue: WorkoutSet['rpe'],
  saving: boolean,
  onSelect: (rpeData: WorkoutSet['rpe']) => void
}) => {

  const handleSelect = (rpe: WorkoutSet['rpe']) => {
    onSelect(rpe);
  }

  return (
    <div 
      className="workout-rpe-form"
      role="group"
      aria-label="RPE"
    >
      <div className="workout-rpe-form__actions">
        {[6, 7, 8, 9, 10].map((rpe) => 
          <button 
            key={rpe}
            disabled={saving}
            aria-pressed={initValue === rpe}
            className="btn"
            onClick={() => handleSelect(rpe !== initValue ? rpe as Rpe : undefined)}
          >
            {rpe}
          </button>
        )}
      </div>
    </div>
  )
}