import { describe, it, expect } from 'vitest';
import { findBestSet, findLastPerformance, summarizeRpe } from './stats';
import { identicalSets, mixedSets, noRpeSets, sameWeightAndRepsSets, sameWeightSets, setsWithoutWeight, someSetsWithoutWeight, workouts } from './fixtures';

describe('summarizeRpe', () => {
  it('Считает min, max и avg только по подходам с RPE', () => {
    expect(summarizeRpe(mixedSets)).toEqual({max: 9, min: 7, avg: 8});
  });

  it('Возвращает одинаковые min, max и avg для подходов с одинаковыми RPE', () => {
    expect(summarizeRpe(identicalSets)).toEqual({max: 7, min: 7, avg: 7});
  });

  it('Возвращает null на массив с подходами без RPE', () => {
    expect(summarizeRpe(noRpeSets)).toBeNull();
  });

  it('Возвращает null на пустой массив', () => {
    expect(summarizeRpe([])).toBeNull();
  });
});

describe('findBestSet', () => {
  it('Возвращает подход с весом, если другие подходы были без веса', () => {
    expect(findBestSet(someSetsWithoutWeight)).toBe(someSetsWithoutWeight[1])
  })

  it('Возвращает подход с большим весом', () => {
    expect(findBestSet(mixedSets)).toBe(mixedSets[1]);
  });

  it('Возвращает подход с большими повторениями для подходов без веса', () => {
    expect(findBestSet(setsWithoutWeight)).toBe(setsWithoutWeight[0]);
  });

  it('Возвращает подход с большими повторениями для подходов с одинаковым весом', () => {
    expect(findBestSet(sameWeightSets)).toBe(sameWeightSets[1]);
  });

  it('Возвращает подход с меньшим RPE для подходов с одинаковым весом и повторениями', () => {
    expect(findBestSet(sameWeightAndRepsSets)).toBe(sameWeightAndRepsSets[2]);
  });

  it('Возвращает последний элемент для подходов с одинаковым весом, повторениями и RPE', () => {
    expect(findBestSet(identicalSets)).toBe(identicalSets[identicalSets.length - 1]);
  });

  it('Возвращает null для пустого массива', () => {
    expect(findBestSet([])).toBeNull();
  });
});

describe('findLastPerfomance', () => {
  it('Возвращает упражнение из последней тренировки, в которой оно было', () => {
    expect(findLastPerformance(workouts, '1')).toBe(workouts[2].exercises[0]);
  });

  it('Возвращает упражнение из последней тренировки, даже если она не последняя в массиве', () => {
    expect(findLastPerformance(workouts, '2')).toBe(workouts[1].exercises[0]);
  });

  it('Возвращает null, если тренировка с таким упражнением не была найдена', () => {
    expect(findLastPerformance(workouts, '3')).toBeNull();
  });

  it('Возвращает null, если массив с тренировками пуст', () => {
    expect(findLastPerformance([], '1')).toBeNull();
  });
})