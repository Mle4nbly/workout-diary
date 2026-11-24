import { useState } from "react";
import type { Workout, WorkoutExercise, WorkoutSet } from "../../domain/types";
import { addSet, editSet, findNextWorkoutExerciseId, removeSet } from "../../domain/workout";
import { Link } from "react-router";
import { WorkoutSetsList } from "./WorkoutSetsList";

export const WorkoutSetsSection = ({workout, workoutExercise, workoutExerciseName, onChange}: {
  workout: Workout,
  workoutExercise: WorkoutExercise,
  workoutExerciseName: string,
  onChange: (workoutData: Workout) => Promise<unknown>
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null)

  const nextWorkoutExerciseId = findNextWorkoutExerciseId(workout, workoutExercise.id);

  const handleAdd = () => {
    setError(null);
    setLoading(true);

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
      })
      .finally(() => {
        setLoading(false);
      })
  };

  const handleEdit = (setData: WorkoutSet) => {
    setError(null);
    setLoading(true);

    return onChange(editSet(workout, workoutExercise.id, setData))
      .finally(() => {
        setLoading(false);
      })
  };

  const handleDelete = (setId: WorkoutSet['id']) => {
    setError(null);
    setLoading(true);

    return onChange(removeSet(workout, workoutExercise.id, setId))
      .finally(() => {
        setLoading(false);
      })
  };

  return (
    <div className="workout-sets-section">
      <header className="workout-exercise-view__header">
        <h1>{workoutExerciseName}</h1>
        <Link className="btn btn--secondary" to={`/workouts/${workout.id}`}>Вернуться</Link>
      </header>
      <WorkoutSetsList
        loading={loading}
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
        <button disabled={loading} className="btn btn--secondary" onClick={handleAdd}>
          Добавить подход
        </button>
      </div>
    </div>
  )
}