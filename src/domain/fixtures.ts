import type { Workout, WorkoutSet } from './types';

export const mixedSets: WorkoutSet[] = [
  { id: '1', weight: 60, reps: 10, rpe: 7 },
  { id: '2', weight: 70, reps: 8, rpe: 8 },
  { id: '3', weight: 70, reps: 6 },
  { id: '4', weight: 65, reps: 8, rpe: 9, note: 'тяжело пошло' },
];

export const someSetsWithoutWeight: WorkoutSet[] = [
  { id: '1', reps: 10, rpe: 7 },
  { id: '2', weight: 70, reps: 6 },
  { id: '3', reps: 8, rpe: 8 },
]

export const setsWithoutWeight: WorkoutSet[] = [
  { id: '1', reps: 10, rpe: 7 },
  { id: '2', reps: 6 },
  { id: '3', reps: 8, rpe: 8 },
]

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
    name: 'Тренировка 1',
    exercises: [
      {
        id: '3',
        exerciseId: "1",
        sets: [{ id: '1', weight: 70, reps: 8, rpe: 8 }],
      },
    ],
    startedAt: '2026-10-15T10:00:00Z',
    finishedAt: '2026-10-15T12:00:00Z',
  },
  {
    id: '2',
    name: 'Тренировка 2',
    exercises: [
      {
        id: '2',
        exerciseId: "2",
        sets: [{ id: '2', weight: 100, reps: 5, rpe: 9 }],
      },
    ],
    startedAt: '2026-10-20T10:00:00Z',
    finishedAt: '2026-10-20T12:00:00Z',
  },
  {
    id: '3',
    name: 'Тренировка 3',
    exercises: [
      {
        id: '3',
        exerciseId: "1",
        sets: [
          { id: '3', weight: 72.5, reps: 6, rpe: 9 },
          { id: '4', weight: 72.5, reps: 5, rpe: 10 },
          { id: '5', weight: 72.5, reps: 5, rpe: 10 },
        ],
      },
      {
        id: '4',
        exerciseId: "2",
        sets: [{ id: '5', weight: 95, reps: 5, rpe: 8 }],
      },
    ],
    startedAt: '2026-10-18T10:00:00Z',
    finishedAt: '2026-10-18T12:00:00Z',
  },
];