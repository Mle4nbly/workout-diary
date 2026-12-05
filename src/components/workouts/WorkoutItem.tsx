import { Link } from "react-router"
import type { Workout } from "../../domain/types"
import { useState } from "react";

export const WorkoutItem = ({ workout, onDelete }: {
  workout: Workout,
  onDelete: (workoutId: Workout['id']) => Promise<unknown>
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null)

  const handleDelete = () => {
    if (!window.confirm(`Хотите удалить тренировку ${workout.name}?`)) {
      return;
    }

    setError(null);
    setLoading(true);

    onDelete(workout.id)
      .catch((error) => {
        setLoading(false);

        if (error instanceof Error) {
          setError(error.message);
          return;
        }

        setError('Неизвестная ошибка');
      })
  }

  return (
    <li>
      <div className="workout-item">
        <Link to={`/workouts/${workout.id}`}>{ workout.name } - { new Date(workout.startedAt).toLocaleDateString('ru-RU') } - { workout.finishedAt ? 'Завершена' : 'Продолжается...' }</Link>
        <button 
          disabled={loading} 
          className="btn btn--danger"
          onClick={handleDelete}
        >
          {loading ? 'Удаление...' : 'Удалить'}
        </button>
        {error && <div role="alert" className="error-container">{error}</div>}
      </div>
    </li>
  )
}