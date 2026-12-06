import type { Workout, WorkoutExercise } from "../../domain/types"
import { WorkoutNotFound } from "../workout-details/WorkoutNotFound"
import { Link } from "react-router"
import { useWorkoutExercise } from "../../hooks/useWorkoutExercise"
import { WorkoutSetsSection } from "./WorkoutSetsSection"
import { WorkoutExerciseHeader } from "./WorkoutExerciseHeader"

export const WorkoutExerciseView = ({id, workoutExerciseId}: {
  id: Workout['id'],
  workoutExerciseId: WorkoutExercise['id'],
}) => {
  const { workout, workoutExercise, workoutExerciseName, loading, saving, error, workoutNotFound, exerciseNotFound, saveWorkout } = useWorkoutExercise(id, workoutExerciseId)

  let content;

  if (loading) content = <p>Загрузка...</p>;

  else if (error) content = <div className="error-container" role="alert">Ошибка: {error}</div>;

  else if (workoutNotFound || !workout) content = <WorkoutNotFound />;

  else if (exerciseNotFound || !workoutExercise || !workoutExerciseName ) content = <div className="not-found workout-exercise-not-found">
    <span>Упражнение не найдено</span>
    <Link className="btn btn--primary" to={`/workouts/${id}`}>Вернуться в тренировку</Link>
  </div>;

  else {
    content = <>
      <WorkoutExerciseHeader
        workout={workout}
        workoutExercise={workoutExercise}
        workoutExerciseName={workoutExerciseName}
        saving={saving}
        onSave={saveWorkout}
      />
      <WorkoutSetsSection 
        workout={workout} 
        workoutExercise={workoutExercise}
        saving={saving}
        onSave={saveWorkout}
      />
    </>
    
  }

  return (
    <div className="workout-exercise-view">
      {content}
    </div>
  )
}