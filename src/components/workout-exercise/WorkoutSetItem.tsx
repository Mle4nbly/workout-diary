import { useState } from "react"
import type { WorkoutSet } from "../../domain/types"

export const WorkoutSetItem = ({listNumber, workoutSet, saving, onEdit, onDelete}: {
  listNumber: number,
  workoutSet: WorkoutSet,
  saving: boolean,
  onEdit: (mode: 'note' | 'values', focusField?: 'weight' | 'reps' | 'rpe') => void,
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
        disabled={saving}
        className="workout-set-item__btn"
        onClick={() => onEdit('values', 'weight')}
      >
        {workoutSet.weight}кг
      </button>
      <span>x</span> 
      <button 
        aria-label={`Изменить повторения ${workoutSet.reps} в подходе ${listNumber}`} 
        disabled={saving}
        className="workout-set-item__btn"
        onClick={() => onEdit('values', 'reps')}
      >
        {workoutSet.reps}
      </button>
      <button 
        aria-label={`Выбрать RPE ${workoutSet.rpe ? workoutSet.rpe : ''} в подходе ${listNumber}`}
        disabled={saving}
        className={`btn btn--${workoutSet.rpe ? 'primary' : 'secondary'}`}
        onClick={() => onEdit('values', 'rpe')}
      >
        {workoutSet.rpe 
          ? `RPE ${workoutSet.rpe}`
          : 'RPE'
        }
      </button>
      <button 
        aria-label={`${workoutSet.note ? 'Редактировать' : 'Добавить'} заметку в подходе ${listNumber}`}
        disabled={saving}
        className={`btn ${workoutSet.note ? 'btn--primary' : 'btn--secondary'}`}
        onClick={() => onEdit('note')}
      >
        Заметка
      </button>
      <button
        className="btn btn--danger"
        aria-label={`Удалить подход ${listNumber}`}
        disabled={saving}
        onClick={handleDelete}
      >
        Удалить
      </button>
      {error && <div role="alert" className="error-container">{error}</div>}
    </div>
  )
}