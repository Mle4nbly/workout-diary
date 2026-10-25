export type MuscleGroup = {
  id: number,
  name: 'legs' | 'back' | 'arms' | 'chest' | 'core',
}

export type Rpe = 6 | 7 | 8 | 9 | 10;

export type Exercise = {
  id: number,
  name: string,
  description?: string,
  muscleGroupId: MuscleGroup['id']
}

export type WorkoutSet = {
  id: number,
  weight: number,
  reps: number,
  rpe?: Rpe,
  note?: string, 
}

export type WorkoutExercise = {
  id: number,
  exerciseId: Exercise['id'],
  sets: WorkoutSet[],
  note?: string, 
}

export type Workout = {
  id: number,
  date: string,
  exercises: WorkoutExercise[],
  note?: string,
}

export type RpeSummary = {
  max: number,
  min: number,
  avg: number,
}