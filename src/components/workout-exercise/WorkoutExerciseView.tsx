import type { Workout, WorkoutExercise, WorkoutSet } from "../../domain/types"
import { WorkoutNotFound } from "../workout-details/WorkoutNotFound"
import { Link } from "react-router"
import { useWorkoutExercise } from "../../hooks/useWorkoutExercise"
import { addSet, editSet, findNextWorkoutExerciseId } from "../../domain/workout"
import { useState } from "react"
import { WorkoutSetsList } from "./WorkoutSetsList"

export const WorkoutExerciseView = ({id, workoutExerciseId}: {
  id: Workout['id'],
  workoutExerciseId: WorkoutExercise['id'],
}) => {
  const { workout, workoutExercise, workoutExerciseName, loading, error, workoutNotFound, exerciseNotFound, saveWorkout } = useWorkoutExercise(id, workoutExerciseId)

  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState<string | null>(null)

  let content;

  if (loading) content = <p>Загрузка...</p>;

  else if (error) content = <div className="error-container" role="alert">Ошибка: {error}</div>;

  else if (workoutNotFound || !workout) content = <WorkoutNotFound />;

  else if (exerciseNotFound || !workoutExercise ) content = <div className="not-found workout-exercise-not-found">
    <span>Упражнение не найдено</span>
    <Link to={`/workouts/${id}`}>Вернуться в тренировку</Link>
  </div>;

  else {
    const nextWorkoutExerciseId = findNextWorkoutExerciseId(workout, workoutExerciseId);

    const handleAdd = () => {
      setAddError(null);
      setAddLoading(true);

      return saveWorkout(addSet(workout, workoutExercise.id, {
        id: crypto.randomUUID(),
        weight: workoutExercise.sets.at(-1)?.weight ?? 0,
        reps: workoutExercise.sets.at(-1)?.reps ?? 0,
      }))
        .catch((error) => {
          if (error instanceof Error) {
            setAddError(error.message);
            return;
          }

          setAddError('Неизвестная ошибка');
        })
        .finally(() => {
          setAddLoading(false);
        })
    };

    const handleEdit = (setData: WorkoutSet) => {
      return saveWorkout(editSet(workout, workoutExercise.id, setData));
    }

    content = <>
      <header className="workout-exercise-view__header">
        <h1>{workoutExerciseName}</h1>
        <Link className="btn btn--secondary" to={`/workouts/${id}`}>Вернуться</Link>
      </header>
      <WorkoutSetsList
        workoutExercise={workoutExercise} 
        onEdit={handleEdit}
      />
      {addError && <div role="alert" className="error-container">{addError}</div>}
      <div className="workout-exercise-view__actions">
        <Link 
          to={nextWorkoutExerciseId 
            ? `/workouts/${id}/exercises/${nextWorkoutExerciseId}`
            : `/workouts/${id}`
          } 
          className="btn btn--primary"
        >
          {nextWorkoutExerciseId 
            ? 'Далее'
            : 'К тренировке'
          }
        </Link>
        <button disabled={addLoading} className="btn btn--secondary" onClick={handleAdd}>
          Добавить подход
        </button>
      </div>
    </>;
  }

  return (
    <div className="workout-exercise-view">
      {content}
    </div>
  )
}