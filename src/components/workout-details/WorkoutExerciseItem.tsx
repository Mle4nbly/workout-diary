import { useState } from "react";
import type { Exercise, WorkoutExercise } from "../../domain/types"
import { Link, useLocation } from "react-router";


export const WorkoutExerciseItem = ({ workoutExercise, exerciseName, onDelete }: {
  workoutExercise: WorkoutExercise,
  exerciseName: Exercise['name'],
  onDelete: (workoutExerciseId: WorkoutExercise['id']) => Promise<unknown>
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const location = useLocation();

  const handleDelete = () => {
    if (!window.confirm(`Хотите удалить упражнение "${exerciseName}" из тренировки?`)) {
      return;
    }

    setError(null);
    setLoading(true);

    onDelete(workoutExercise.id)
      .catch((error) => {
        setLoading(false);

        if (error instanceof Error) {
          setError(error.message);

          return;
        };

        setError('Неизвестная ошибка');
      });
  }

  return (
    <li>
      <div className="workout-exercise-item">
        <Link to={`${location.pathname}/exercises/${workoutExercise.id}`}>{exerciseName}</Link>
        <button 
          aria-label={`Удалить ${exerciseName}`}
          className="btn btn-delete"
          disabled={loading}  
          onClick={handleDelete}
        >
          {loading ? 'Удаление...' : "Удалить"}
        </button>
        {error && <div className="error-container" role="alert" >{error}</div>}
      </div>
    </li>
  )
}