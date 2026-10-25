import type { Exercise, Rpe, Workout, WorkoutExercise, WorkoutSet } from "./types";

export const summarizeRpe = (sets: WorkoutSet[]): {minRpe: number, maxRpe: number, avgRpe: number} | null => {
  const rpeList: Rpe[] = [];
  sets.forEach((set) => {
    if (set.rpe !== undefined) {
      rpeList.push(set.rpe)
    }
  })

  if (rpeList.length) {
    const minRpe = Math.min(...rpeList);
    const maxRpe = Math.max(...rpeList);

    const avgRpe = rpeList.reduce((acc, val) => acc + val, 0) / rpeList.length;

    return {minRpe, maxRpe, avgRpe};
  }

  return null;
}

export const bestSet = (sets: WorkoutSet[]): WorkoutSet | null => {
  if (sets.length) {
    return sets.reduce((prev, set) => {
      if (prev.weight !== set.weight) return prev.weight > set.weight ? prev : set;
      if (prev.reps !== set.reps) return prev.reps > set.reps ? prev : set;
      if (prev.rpe && set.rpe) return prev.rpe < set.rpe ? prev : set;
      if (prev.rpe || set.rpe) return prev.rpe ? prev : set;

      return set;
    })
  }

  return null;
}

export const lastPerformance = (workouts: Workout[], exerciseId: Exercise['id']): WorkoutExercise | null => {
  const workoutsWithExercise = workouts.filter((workout) => {
    return workout.exercises.some((exercise) => exercise.exerciseId === exerciseId);
  })
  
  if (workoutsWithExercise.length) {
    const lastWorkout = workoutsWithExercise.reduce((prev, workout) => {
      if (Date.parse(prev.date) > Date.parse(workout.date)) return prev;

      return workout;
    })

    const found = lastWorkout.exercises.find((exercise) => exercise.exerciseId === exerciseId);
    if (found) return found;
  }

  return null;
}