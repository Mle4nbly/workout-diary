import type { Workout, WorkoutExercise, WorkoutSet } from "./types";

export const addSet = (workout: Workout, workoutExerciseId: WorkoutExercise['id'], workoutSet: WorkoutSet): Workout => ({
  ...workout,
  exercises: workout.exercises.map((exercise) => 
    exercise.id === workoutExerciseId 
      ? { 
          ...exercise, 
          sets: [...exercise.sets, workoutSet] 
        } 
      : exercise
    ),
});

export const removeSet = (workout: Workout, workoutExerciseId: WorkoutExercise['id'], workoutSetId: WorkoutSet['id']): Workout => ({
  ...workout,
  exercises: workout.exercises.map((exercise) => 
    exercise.id === workoutExerciseId 
      ? { 
          ...exercise, 
          sets: exercise.sets.filter((workoutSet) => workoutSet.id !== workoutSetId) 
        } 
      : exercise
    ),
});

export const editSet = (workout: Workout, workoutExerciseId: WorkoutExercise['id'], workoutSet: WorkoutSet): Workout => ({
  ...workout,
  exercises: workout.exercises.map((exercise) => 
    exercise.id === workoutExerciseId
      ? {
          ...exercise,
          sets: exercise.sets.map((set) => set.id === workoutSet.id ? workoutSet : set)
        }
      : exercise
    ),
});

export const addExercise = (workout: Workout, workoutExercise: WorkoutExercise): Workout => ({
  ...workout,
  exercises: [...workout.exercises, workoutExercise],
});

export const removeExercise = (workout: Workout, workoutExerciseId: WorkoutExercise['id']): Workout => ({
  ...workout,
  exercises: workout.exercises.filter((exercise) => exercise.id !== workoutExerciseId),
});

export const editExerciseNote = (workout: Workout, workoutExerciseId: WorkoutExercise['id'], note: WorkoutExercise['note']): Workout => ({
  ...workout,
  exercises: workout.exercises.map((exercise) => 
    exercise.id === workoutExerciseId 
      ? {...exercise, note}
      : exercise
    ),
});

export const editWorkout = (workout: Workout, workoutData: Partial<Omit<Workout, 'id' | 'exercises'>>): Workout => ({
  ...workout,
  ...workoutData,
});

export const finishWorkout = (workout: Workout, finishedAt: string): Workout => (
  !workout.finishedAt ? {...workout, finishedAt} : workout
);

export const findNextWorkoutExerciseId = (workout: Workout, currentWorkoutExerciseId: WorkoutExercise['id']): WorkoutExercise['id'] | undefined => {
  const currentExerciseIndex = workout.exercises.findIndex((workoutExercise) => workoutExercise.id === currentWorkoutExerciseId)

  if (currentExerciseIndex === -1) return undefined;

  return workout.exercises[currentExerciseIndex + 1]?.id;
}