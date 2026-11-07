import { describe, it, expect } from 'vitest';
import { addSet, removeSet } from './workout';
import { workouts } from './fixtures';

describe('addSet', () => {
  it('После добавления подход добавляется в конец', () => {
    const newSet = { id: '1', reps: 12 };
    const editedWorkout = addSet(workouts[2], '4', newSet);

    expect(newSet).toBe(editedWorkout.exercises[1].sets.at(-1));
  });

  it('После добавления подхода другие упражнение остались теми же объектами', () => {
    const newSet = { id: '1', reps: 12 };
    const editedWorkout = addSet(workouts[2], '4', newSet);

    expect(editedWorkout.exercises[0]).toBe(workouts[2].exercises[0]);
    expect(editedWorkout.exercises[1]).not.toBe(workouts[2].exercises[1]);
  });

  it('После добавления подхода исходная тренировка не изменилась', () => { 
    const setsCount = workouts[2].exercises[1].sets.length;

    addSet(workouts[2], '4', { id: '1', reps: 12 });

    expect(workouts[2].exercises[1].sets.length).toBe(setsCount);
  })
})

describe('removeSet', () => {
  it('Подход исчезает из нужного упражнения, а остальные подходы остаются', () => {
    const editedWorkout = removeSet(workouts[2], '3', '3');

    expect(editedWorkout.exercises[0].sets).toEqual([ workouts[2].exercises[0].sets[1], workouts[2].exercises[0].sets[2] ]);
  });

  it('Подход с таким же id, но в другом упражнении не удаляется', () => {
    const setsCount = workouts[2].exercises[1].sets.length;

    const editedWorkout = removeSet(workouts[2], '3', '5');

    expect(editedWorkout.exercises[1].sets.length).toBe(setsCount);
  });

  it('После удаления подхода исходная тренировка не изменилась', () => {
    const setsCount = workouts[2].exercises[0].sets.length;

    removeSet(workouts[2], '3', '3');

    expect(workouts[2].exercises[0].sets.length).toBe(setsCount);
  });
})