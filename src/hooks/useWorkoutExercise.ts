import { getExerciseName } from "../domain/exercises";
import type { Workout, WorkoutExercise } from "../domain/types";
import { useExercises } from "./useExercises";
import { useWorkout } from "./useWorkout"

export const useWorkoutExercise = (workoutId: Workout['id'], workoutExerciseId: WorkoutExercise['id']) => {
  const { workout, loading: workoutLoading, error: workoutError, notFound: workoutNotFound, saveWorkout, saving } = useWorkout(workoutId);
  const { exercises, loading: exercisesLoading, error: exercisesError } = useExercises();

  const workoutExercise = workout?.exercises.find((workoutExercise) => workoutExercise.id === workoutExerciseId);
  const workoutExerciseName = workoutExercise ? getExerciseName(exercises, workoutExercise.exerciseId) : undefined;

  const loading = workoutLoading || exercisesLoading;
  const error = workoutError ?? exercisesError;

  const exerciseNotFound = !loading && !error && !workoutExercise && !workoutNotFound;

  return { workout, workoutExercise, workoutExerciseName, loading, saving, error, exerciseNotFound, workoutNotFound, saveWorkout };
}