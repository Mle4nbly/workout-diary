import { Link } from "react-router";
import { getMuscleGroupName } from "../../domain/muscleGroups";
import type { Exercise } from "../../domain/types";
import { useState } from "react";
import { ExerciseForm } from "./ExerciseForm";

export const ExerciseItem = ({ exercise, onDelete, onEdit }: { 
  exercise: Exercise, 
  onDelete: (exerciseId: Exercise['id']) => Promise<unknown>, 
  onEdit: (exerciseId: Exercise['id'], data: Omit<Exercise, 'id'>) => Promise<unknown>
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isEditing, setIsEditing] = useState(false);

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
      });
  }

  const handleEdit = (data: Omit<Exercise, 'id'>) => {
    return onEdit(id, data).then(() => {
      setIsEditing(false);
    });
  }

  return (
    <li>
      <div className="exercise-item">
        {
          isEditing 
          ? <ExerciseForm 
            onSubmit={handleEdit}
            initValues={exercise}
            submitLabel="Сохранить"
            onClose={() => setIsEditing(false)}
          />
          : <>
            <Link to={`/exercises/${id}`}>{name} ({getMuscleGroupName(muscleGroupId)})</Link>
            <button aria-label={`Редактировать ${name}`} onClick={() => setIsEditing(true)} className="btn btn--secondary">Редактировать</button>
            <button aria-label={`Удалить ${name}`} disabled={loading} onClick={handleDelete} className="btn btn--danger">{loading ? 'Удаление...' : 'Удалить'}</button>
            {error && <div className="error-container" role="alert" >{error}</div>}
          </>
        }
      </div>
    </li>
  )
}