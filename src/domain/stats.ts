import type { Exercise, Rpe, RpeSummary, Workout, WorkoutExercise, WorkoutSet } from "./types";

export const summarizeRpe = (sets: WorkoutSet[]): RpeSummary | null => {
  const rpes: Rpe[] = [];
  sets.forEach((set) => {
    if (set.rpe !== undefined) {
      rpes.push(set.rpe)
    }
  })

  if (rpes.length) {
    const min = Math.min(...rpes);
    const max = Math.max(...rpes);

    const avg = rpes.reduce((acc, val) => acc + val, 0) / rpes.length;

    return {min, max, avg};
  }

  return null;
}

export const findBestSet = (sets: WorkoutSet[]): WorkoutSet | null => {
  if (sets.length) {
    return sets.reduce((prev, set) => {
      if (prev.weight !== set.weight) {
        if (prev.weight == undefined || set.weight == undefined) return prev.weight !== undefined ? prev : set;
        return prev.weight > set.weight ? prev : set
      };
      if (prev.reps !== set.reps) return prev.reps > set.reps ? prev : set;
      if (prev.rpe && set.rpe) return prev.rpe < set.rpe ? prev : set;
      if (prev.rpe || set.rpe) return prev.rpe ? prev : set;

      return set;
    })
  }

  return null;
}

export const findLastPerformance = (workouts: Workout[], exerciseId: Exercise['id']): WorkoutExercise | null => {
  const workoutsWithExercise = workouts.filter((workout) => {
    return workout.exercises.some((exercise) => exercise.exerciseId === exerciseId);
  })
  
  if (workoutsWithExercise.length) {
    const latest = workoutsWithExercise.reduce((prev, workout) => {
      if (Date.parse(prev.startedAt) > Date.parse(workout.startedAt)) return prev;

      return workout;
    })

    const found = latest.exercises.find((exercise) => exercise.exerciseId === exerciseId);
    if (found) return found;
  }

  return null;
}