import type { Workout, WorkoutSet } from './types';

export const mixedSets: WorkoutSet[] = [
  { id: '1', weight: 60, reps: 10, rpe: 7 },
  { id: '2', weight: 70, reps: 8, rpe: 8 },
  { id: '3', weight: 70, reps: 6 },
  { id: '4', weight: 65, reps: 8, rpe: 9, note: 'тяжело пошло' },
];

export const sameWeightSets: WorkoutSet[] = [
  { id: '1', weight: 80, reps: 5, rpe: 8 },
  { id: '2', weight: 80, reps: 6, rpe: 9 },
  { id: '3', weight: 80, reps: 4, rpe: 7 },
];
export const sameWeightAndRepsSets: WorkoutSet[] = [
  { id: '1', weight: 100, reps: 3, rpe: 9 },
  { id: '2', weight: 100, reps: 3 },
  { id: '3', weight: 100, reps: 3, rpe: 8 },
];

export const identicalSets: WorkoutSet[] = [
  { id: '1', weight: 50, reps: 12, rpe: 7 },
  { id: '2', weight: 50, reps: 12, rpe: 7 },
];

export const noRpeSets: WorkoutSet[] = [
  { id: '1', weight: 20, reps: 15 },
  { id: '2', weight: 20, reps: 15 },
];

export const emptySets: WorkoutSet[] = [];

export const workouts: Workout[] = [
  {
    id: '1',
    date: '2026-10-15',
    exercises: [
      {
        id: '1',
        exerciseId: "1",
        sets: [{ id: '1', weight: 70, reps: 8, rpe: 8 }],
      },
    ],
  },
  {
    id: '2',
    date: '2026-10-20',
    exercises: [
      {
        id: '2',
        exerciseId: "2",
        sets: [{ id: '2', weight: 100, reps: 5, rpe: 9 }],
      },
    ],
  },
  {
    id: '3',
    date: '2026-10-18',
    exercises: [
      {
        id: '3',
        exerciseId: "1",
        sets: [
          { id: '3', weight: 72.5, reps: 6, rpe: 9 },
          { id: '4', weight: 72.5, reps: 5, rpe: 10 },
        ],
      },
      {
        id: '4',
        exerciseId: "2",
        sets: [{ id: '5', weight: 95, reps: 5, rpe: 8 }],
      },
    ],
  },
];