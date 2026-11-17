import type { Workout, WorkoutExercise } from "../../domain/types"
import { WorkoutNotFound } from "../workout-details/WorkoutNotFound"
import { Link, useNavigate } from "react-router"
import { useWorkoutExercise } from "../../hooks/useWorkoutExercise"
import { WorkoutSetsList } from "./WorkoutSetsList"
import { findNextWorkoutExerciseId } from "../../domain/workout"

export const WorkoutExerciseView = ({id, workoutExerciseId}: {
  id: Workout['id'],
  workoutExerciseId: WorkoutExercise['id'],
}) => {
  const navigate = useNavigate();
  const { workout, workoutExercise, workoutExerciseName, loading, error, workoutNotFound, exerciseNotFound } = useWorkoutExercise(id, workoutExerciseId)

  let content;

  if (loading) content = <p>Загрузка...</p>;

  else if (error) content = <div className="error-container" role="alert">Ошибка: {error}</div>;

  else if (workoutNotFound || !workout) content = <WorkoutNotFound />;

  else if (exerciseNotFound || !workoutExercise) content = <div className="not-found workout-exercise-not-found">
    <span>Упражнение не найдено</span>
    <Link to={`/workouts/${id}`}>Вернуться в тренировку</Link>
  </div>;

  else {
    const nextWorkoutExerciseId = findNextWorkoutExerciseId(workout, workoutExerciseId);

    content = <>
      <header className="workout-exercise-view__header">
        <h1>{workoutExerciseName}</h1>
        <Link to={`/workouts/${id}`}>К тренировке</Link>
      </header>
      <WorkoutSetsList sets={workoutExercise.sets}/>
      <div className="workouts-exercise-view__actions">
        <button className="btn btn-next" onClick={() => navigate(
          nextWorkoutExerciseId 
          ? `/workouts/${id}/exercises/${nextWorkoutExerciseId}`
          : `/workouts/${id}`
        )}>Далее</button>
      </div>
    </>;
  }

  return (
    <div className="workout-exercise-view">
      {content}
    </div>
  )
}