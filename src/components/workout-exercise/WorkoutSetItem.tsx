import type { WorkoutSet } from "../../domain/types"

export const WorkoutSetItem = ({listNumber, workoutSet, onEdit}: {
  listNumber: number,
  workoutSet: WorkoutSet,
  onEdit: (focusField: 'weight' | 'reps') => void
}) => {
  return (
    <>
      <button aria-label={`Изменить вес в подходе ${listNumber}`} onClick={() => onEdit('weight')}>{workoutSet.weight}кг</button>
      <span>x</span> 
      <button 
        aria-label={`Изменить повторения в подходе ${listNumber}`} 
        onClick={() => onEdit('reps')}>{workoutSet.reps}
      </button>
      {workoutSet.rpe && <span>RPE: {workoutSet.rpe}</span>}
    </>
  )
}