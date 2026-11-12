import type { Exercise, WorkoutExercise } from "../../domain/types"

const getExerciseName = (exercises: Exercise[], exerciseId: Exercise['id']): Exercise['name'] => {
  const foundExercise = exercises.find((exercise) => exercise.id === exerciseId);

  return foundExercise ? foundExercise.name : 'Не определено';
}

export const WorkoutExercisesList = ({ workoutExercises, exercises }: { workoutExercises: WorkoutExercise[], exercises: Exercise[] }) => {

  let content;

  if (!workoutExercises.length) content = <p>Упражнений нет</p>;

  else content = <ul>
    {workoutExercises.map(workoutExercise => 
      <li key={workoutExercise.id}>{getExerciseName(exercises, workoutExercise.exerciseId)}</li>
    )}
  </ul>

  return (
    <>
      {content}
    </>
  )
}