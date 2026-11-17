import type { Exercise } from "./types";

export const getExerciseName = (exercises: Exercise[], exerciseId: Exercise['id']): Exercise['name'] => {
  const foundExercise = exercises.find((exercise) => exercise.id === exerciseId);

  return foundExercise ? foundExercise.name : 'Не определено';
}