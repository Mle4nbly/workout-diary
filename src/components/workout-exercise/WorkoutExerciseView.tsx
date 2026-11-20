import type { Workout, WorkoutExercise } from "../../domain/types"
import { WorkoutNotFound } from "../workout-details/WorkoutNotFound"
import { Link } from "react-router"
import { useWorkoutExercise } from "../../hooks/useWorkoutExercise"
import { findNextWorkoutExerciseId } from "../../domain/workout"
import { WorkoutSetsSection } from "./WorkoutSetsSection"

export const WorkoutExerciseView = ({id, workoutExerciseId}: {
  id: Workout['id'],
  workoutExerciseId: WorkoutExercise['id'],
}) => {
  const { workout, workoutExercise, workoutExerciseName, loading, error, workoutNotFound, exerciseNotFound, saveWorkout } = useWorkoutExercise(id, workoutExerciseId)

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

    content = <>
      <header className="workout-exercise-view__header">
        <h1>{workoutExerciseName}</h1>
        <Link className="btn btn--secondary" to={`/workouts/${id}`}>Вернуться</Link>
      </header>
      <WorkoutSetsSection workout={workout} workoutExercise={workoutExercise} onChange={saveWorkout}/>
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
      </div>
    </>;
  }

  return (
    <div className="workout-exercise-view">
      {content}
    </div>
  )
}