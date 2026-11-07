import type { Workout, WorkoutExercise, WorkoutSet } from "./types";

export const addSet = (workout: Workout, workoutExerciseId: WorkoutExercise['id'], workoutSet: WorkoutSet): Workout => ({
  ...workout,
  exercises: workout.exercises.map((exercise) => 
    exercise.id === workoutExerciseId 
      ? { 
          ...exercise, 
          sets: [...exercise.sets, workoutSet] 
        } 
      : exercise),
})

export const removeSet = (workout: Workout, workoutExerciseId: WorkoutExercise['id'], workoutSetId: WorkoutSet['id']): Workout => ({
  ...workout,
  exercises: workout.exercises.map((exercise) => 
    exercise.id === workoutExerciseId 
      ? { 
          ...exercise, 
          sets: exercise.sets.filter((workoutSet) => workoutSet.id !== workoutSetId) 
        } 
      : exercise)
});