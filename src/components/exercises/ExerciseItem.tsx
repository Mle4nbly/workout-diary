import { Link } from "react-router";
import { getMuscleGroupName } from "../../domain/muscleGroups";
import type { Exercise } from "../../domain/types";
import { useState } from "react";

export const ExerciseItem = ({ exercise, onDelete }: { exercise: Exercise, onDelete: (exerciseId: Exercise['id']) => Promise<unknown> }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null)

  const { id, name, muscleGroupId } = exercise;

  const handleDelete = () => {
    if (!window.confirm(`Хотите удалить упражнение ${name}?`)) {
      return;
    }

    setError(null);
    setLoading(true);

    onDelete(id)
      .catch((error) => {
        setLoading(false);

        if (error instanceof Error) {
          setError(error.message);

          return;
        };

        setError('Неизвестная ошибка');
      })
  }

  return (
    <li>
      <Link to={`/exercises/${id}`}>{name} ({getMuscleGroupName(muscleGroupId)})</Link>
      <button aria-label={`Удалить ${name}`} disabled={loading} onClick={handleDelete} className="btn btn-delete">{loading ? 'Удаление...' : 'Удалить'}</button>
      {error && <div className="error-container" role="alert" >{error}</div>}
    </li>
  )
}