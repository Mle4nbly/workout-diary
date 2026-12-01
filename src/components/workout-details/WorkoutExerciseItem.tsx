import { useState } from "react";
import type { Exercise, WorkoutExercise } from "../../domain/types"
import { Link, useParams } from "react-router";

export const WorkoutExerciseItem = ({ workoutExercise, exerciseName, saving, onDelete }: {
  workoutExercise: WorkoutExercise,
  exerciseName: Exercise['name'],
  saving: boolean,
  onDelete: (workoutExerciseId: WorkoutExercise['id']) => Promise<unknown>
}) => {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { id } = useParams();

  const handleDelete = () => {
    if (!window.confirm(`Хотите удалить упражнение "${exerciseName}" из тренировки?`)) {
      return;
    }

    setError(null);
    setDeleting(true);

    onDelete(workoutExercise.id)
      .catch((error) => {
        setDeleting(false);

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
        <Link to={`/workouts/${id}/exercises/${workoutExercise.id}`}>{exerciseName}</Link>
        <button 
          aria-label={`Удалить ${exerciseName}`}
          className="btn btn--danger"
          disabled={saving}  
          onClick={handleDelete}
        >
          {deleting ? 'Удаление...' : "Удалить"}
        </button>
        {error && <div className="error-container" role="alert" >{error}</div>}
      </div>
    </li>
  )
}