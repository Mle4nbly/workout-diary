import { useState } from "react";
import type { Exercise } from "../../domain/types"

export const WorkoutExerciseForm = ({ exercises, saving, onAdd, onClose }: {
  exercises: Exercise[],
  saving: boolean,
  onAdd: (exerciseId: Exercise['id']) => Promise<unknown>,
  onClose: () => void
}) => {
  const [exerciseValue, setExerciseValue] = useState<Exercise['id']>('');

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    setError(null);

    onAdd(exerciseValue)
      .then(() => {
        onClose();
      })
      .catch((error) => {
        if (error instanceof Error) {
          setError(error.message);
          return;
        }

        setError('Неизвестная ошибка');
      });
  };

  return (
    <form noValidate className="workout-exercise-form" onSubmit={(e) => handleSubmit(e)}>
      <div className="select-field">
        <select 
          name="workout-exercise" 
          id="workout-exercise"
          aria-label="Упражнение"
          value={exerciseValue}
          onChange={(e) => setExerciseValue(e.target.value)}
          disabled={saving}
        >
          <option value="">Выберите упражнение</option>
          {exercises.map((exercise) => <option key={exercise.id} value={exercise.id}>{exercise.name}</option>)}
        </select>
      </div>
      <button disabled={saving || !exerciseValue} className="btn btn--primary">Добавить</button>
      <button type="button" disabled={saving} className="btn btn--secondary" onClick={onClose}>Отменить</button>
      {error && <div role="alert" className="error-container">{error}</div>}
    </form>
  )
}