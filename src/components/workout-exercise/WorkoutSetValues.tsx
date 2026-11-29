import type { WorkoutSet } from "../../domain/types"

export const WorkoutSetValues = ({workoutSet, listNumber, saving, onEdit}: {
  workoutSet: WorkoutSet,
  listNumber: number,
  saving: boolean,
  onEdit: (focusField: 'weight' | 'reps') => void,
}) => {

  return (
    <div className="workout-set-values">
      <button
          aria-label={`Изменить вес ${workoutSet.weight} в подходе ${listNumber}`} 
          disabled={saving}
          className="workout-set-values__btn"
          onClick={() => onEdit('weight')}
        >
          {workoutSet.weight}кг
        </button>
        <span>x</span> 
        <button 
          aria-label={`Изменить повторения ${workoutSet.reps} в подходе ${listNumber}`} 
          disabled={saving}
          className="workout-set-values__btn"
          onClick={() => onEdit('reps')}
        >
          {workoutSet.reps}
        </button>
    </div>
  )
}