import { useState } from "react"
import type { WorkoutSet } from "../../domain/types"

export const WorkoutSetItem = ({listNumber, workoutSet, loading, onEdit, onDelete}: {
  listNumber: number,
  workoutSet: WorkoutSet,
  loading: boolean,
  onEdit: (focusField: 'weight' | 'reps' | 'rpe') => void,
  onDelete: (setId: WorkoutSet['id']) => Promise<unknown>
}) => {
  const [error, setError] = useState<string | null>(null);

  const handleDelete = () => {
    setError(null);

    onDelete(workoutSet.id)
      .catch((error) => {
        if (error instanceof Error) {
          setError(error.message);
          return;
        }

        setError('Неизвестная ошибка');
      })
  }

  return (
    <div className="workout-set-item">
      <button
        aria-label={`Изменить вес ${workoutSet.weight} в подходе ${listNumber}`} 
        disabled={loading}
        className="workout-set-item__btn"
        onClick={() => onEdit('weight')}
      >
        {workoutSet.weight}кг
      </button>
      <span>x</span> 
      <button 
        aria-label={`Изменить повторения ${workoutSet.reps} в подходе ${listNumber}`} 
        disabled={loading}
        className="workout-set-item__btn"
        onClick={() => onEdit('reps')}
      >
        {workoutSet.reps}
      </button>
      <button 
        aria-label={`Выбрать RPE ${workoutSet.rpe ? workoutSet.rpe : ''} в подходе ${listNumber}`}
        disabled={loading}
        className={`btn btn--${workoutSet.rpe ? 'primary' : 'secondary'}`}
        onClick={() => onEdit('rpe')}
      >
        {workoutSet.rpe 
          ? `RPE ${workoutSet.rpe}`
          : 'RPE'
        }
      </button>
      <button
        className="btn btn--danger"
        aria-label={`Удалить подход ${listNumber}`}
        disabled={loading}
        onClick={handleDelete}
      >
        Удалить
      </button>
      {error && <div role="alert" className="error-container">{error}</div>}
    </div>
  )
}