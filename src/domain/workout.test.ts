import { describe, it, expect } from 'vitest';
import { addExercise, addSet, editExerciseNote, editSet, editWorkout, findNextWorkoutExerciseId, finishWorkout, removeExercise, removeSet } from './workout';
import { workouts } from './fixtures';
import type { Workout, WorkoutExercise, WorkoutSet } from './types';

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
  });
});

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
});

describe('editSet', () => {
  it('Редактируемый подход заменяется на новый', () => {
    const setData: WorkoutSet = {
      id: '3',
      weight: 80,
      reps: 5,
      rpe: 9,
    };

    const editedWorkout = editSet(workouts[2], '3', setData);

    expect(editedWorkout.exercises[0].sets[0]).toBe(setData);
  });

  it('После изменения подхода остальные подходы не изменяются', () => {
    const exerciseSets = workouts[2].exercises[0].sets;

    const setData: WorkoutSet = {
      id: '3',
      weight: 80,
      reps: 5,
      rpe: 9,
    };

    const editedWorkout = editSet(workouts[2], '3', setData);

    expect(editedWorkout.exercises[0].sets).toEqual([setData, exerciseSets[1], exerciseSets[2]]);
    expect(workouts[2].exercises[0].sets[0]).not.toBe(setData);
  });
  
  it('После изменения несуществующего подхода  список подходов остается неизменным', () => {
    const exerciseSets = workouts[2].exercises[0].sets;

    const setData: WorkoutSet = {
      id: '12',
      weight: 80,
      reps: 5,
      rpe: 9,
    };

    const editedWorkout = editSet(workouts[2], '3', setData);

    expect(editedWorkout.exercises[0].sets).toEqual([exerciseSets[0], exerciseSets[1], exerciseSets[2]]);
  })
});

describe('addExercise', () => {
  it('После добавления упражнение добавляется в конец', () => {
    const exerciseData: WorkoutExercise = {
      id: '12',
      exerciseId: '1',
      sets: [],
    };

    const editedWorkout = addExercise(workouts[2], exerciseData);

    expect(editedWorkout.exercises.at(-1)).toBe(exerciseData);
  });
});

describe('removeExercise', () => {
  it('После удаления упражнения исчезает из стренировки, а остальные упражнения остаются', () => {
    const editedWorkout = removeExercise(workouts[2], '3');

    expect(editedWorkout.exercises).toEqual([workouts[2].exercises[1]]);
  });
});

describe('editExerciseNote', () => {
  it('После добавления заметка добавляется к нужному упражнению', () => {
    const noteData = 'Техника остается стабильной';

    const editedWorkout = editExerciseNote(workouts[2], '3', noteData);

    expect(editedWorkout.exercises[0].note).toBe(noteData);
  });
});

describe('editWorkout', () => {
  it('Редактируемые поля тренировки заменяются на новые', () => {
    const workoutData: Partial<Omit<Workout, 'id' | 'exercises'>> = {
      name: 'Тренировка верха',
      note: 'Рабочие веса вернулись',
    };

    const editedWorkout = editWorkout(workouts[0], workoutData);

    expect(editedWorkout.name).toBe(workoutData.name);
    expect(editedWorkout.note).toBe(workoutData.note);
  });

  it('Остальные поля тренировки не изменяются', () => {
    const workoutData: Partial<Omit<Workout, 'id' | 'exercises'>> = {
      name: 'Тренировка верха',
      note: 'Рабочие веса вернулись',
    };

    const editedWorkout = editWorkout(workouts[0], workoutData);

    expect(editedWorkout.finishedAt).toBe(workouts[0].finishedAt);
  });
});

describe('finishWorkout', () => {
  it('Уже завершенная тренировка не изменяется', () => {
    const dateData = '2026-10-17T12:00:00Z';
    const editedWorkout = finishWorkout(workouts[0], dateData);

    expect(editedWorkout).toBe(workouts[0]);
    expect(editedWorkout.finishedAt).not.toBe(dateData);
  });

  it('После завершения тренировки добавляется время завершения', () => {
    const dateData = '2026-10-20T12:00:00Z';
    const editedWorkout = finishWorkout(workouts[1], dateData);

    expect(editedWorkout.finishedAt).toBe(dateData);
  });
});

describe('findNextWorkoutExerciseId', () => {
  it('Возвращает id следующего упражнения в списке, если оно есть', () => {
    expect(findNextWorkoutExerciseId(workouts[2], '3')).toBe(workouts[2].exercises[1].id);
  });

  it('Возвращает undefined, если текущее упражнение - последнее', () => {
    expect(findNextWorkoutExerciseId(workouts[2], '4')).toBeUndefined();
  });

  it('Возвращает undefined, если указанное текущее упражнение не найдено', () => {
    expect(findNextWorkoutExerciseId(workouts[2], '5')).toBeUndefined();
  });
});