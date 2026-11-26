import { useState } from "react";
import type { Workout, WorkoutExercise, WorkoutSet } from "../../domain/types";
import { addSet, editSet, findNextWorkoutExerciseId, removeSet } from "../../domain/workout";
import { Link } from "react-router";
import { WorkoutSetsList } from "./WorkoutSetsList";

export const WorkoutSetsSection = ({workout, workoutExercise, saving, onChange}: {
  workout: Workout,
  workoutExercise: WorkoutExercise,
  saving: boolean,
  onChange: (workoutData: Workout) => Promise<unknown>
}) => {
  const [error, setError] = useState<string | null>(null)

  const nextWorkoutExerciseId = findNextWorkoutExerciseId(workout, workoutExercise.id);

  const handleAdd = () => {
    setError(null);

    return onChange(addSet(workout, workoutExercise.id, {
      id: crypto.randomUUID(),
      weight: workoutExercise.sets.at(-1)?.weight ?? 0,
      reps: workoutExercise.sets.at(-1)?.reps ?? 0,
    }))
      .catch((error) => {
        if (error instanceof Error) {
          setError(error.message);
          return;
        }

        setError('Неизвестная ошибка');
      });
  };

  const handleEdit = (setData: WorkoutSet) => {
    setError(null);

    return onChange(editSet(workout, workoutExercise.id, setData));
  };

  const handleDelete = (setId: WorkoutSet['id']) => {
    setError(null);

    return onChange(removeSet(workout, workoutExercise.id, setId));
  };

  return (
    <div className="workout-sets-section">
      <WorkoutSetsList
        saving={saving}
        workoutExercise={workoutExercise} 
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      {error && <div role="alert" className="error-container">{error}</div>}
      <div className="workout-exercise-view__actions">
        <Link 
          to={nextWorkoutExerciseId 
            ? `/workouts/${workout.id}/exercises/${nextWorkoutExerciseId}`
            : `/workouts/${workout.id}`
          } 
          className="btn btn--primary"
        >
          {nextWorkoutExerciseId 
            ? 'Далее'
            : 'К тренировке'
          }
        </Link>
        <button disabled={saving} className="btn btn--secondary" onClick={handleAdd}>
          Добавить подход
        </button>
      </div>
    </div>
  )
}