import { useState } from "react"
import type { Workout } from "../../domain/types"
import { Link } from "react-router"
import { finishWorkout } from "../../domain/workout"

export const WorkoutActions = ({workout, saving, onSave}: {
  workout: Workout,
  saving: boolean,
  onSave: (workoutData: Workout) => Promise<unknown>,
}) => {
  const [finishing, setFinishing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleFinish = () => {
    const now = new Date().toISOString();

    setError(null);
    setFinishing(true);

    onSave(finishWorkout(workout, now))
      .catch((error) => {
        if (error instanceof Error) {
          setError(error.message);
          return;
        }

        setError('Неизвестная ошибка');
      })
      .finally(() => {
        setFinishing(false)
      })
  }

  return (
    <div className="workout-actions">
      {error && <div role="alert" className="error-container">{error}</div>}
      {workout.finishedAt
        ? <Link 
          to={'/workouts'} 
          className="btn btn--primary"
        >
          К списку тренировок
        </Link>    
        : <button
          className="btn btn--primary"
          disabled={saving}
          onClick={handleFinish}
        >
          {finishing ? 'Завершение...' : 'Завершить'}
        </button>     
      }
    </div>
  )
}