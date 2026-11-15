import type { Exercise, WorkoutExercise } from "../../domain/types"
import { WorkoutExerciseItem } from "./WorkoutExerciseItem";

const getExerciseName = (exercises: Exercise[], exerciseId: Exercise['id']): Exercise['name'] => {
  const foundExercise = exercises.find((exercise) => exercise.id === exerciseId);

  return foundExercise ? foundExercise.name : 'Не определено';
}

export const WorkoutExercisesList = ({ workoutExercises, exercises, onDelete }: { 
  workoutExercises: WorkoutExercise[], 
  exercises: Exercise[],
  onDelete: (workoutExerciseId: WorkoutExercise['id']) => Promise<unknown>
}) => {

  let content;

  if (!workoutExercises.length) content = <p>Упражнений нет</p>;

  else content = <ul className="workout-exercises-list">
    {workoutExercises.map(workoutExercise => 
      <WorkoutExerciseItem 
        key={workoutExercise.id}
        workoutExercise={workoutExercise} 
        exerciseName={getExerciseName(exercises, workoutExercise.exerciseId)} 
        onDelete={onDelete}
      />
    )}
  </ul>

  return (
    <>
      {content}
    </>
  )
}