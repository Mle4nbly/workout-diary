import type { MuscleGroup } from "./types";

export const MUSCLE_GROUPS: MuscleGroup[] = [
  {
    id: 'legs',
    name: 'Ноги',
  },
  {
    id: 'chest',
    name: 'Грудь',
  },
  {
    id: 'core',
    name: 'Пресс',
  },
  {
    id: 'arms',
    name: 'Руки',
  },
  {
    id: 'back',
    name: 'Спина',
  },
];

export const getMuscleGroupName = (id: MuscleGroup['id']) => {
  const muscleGroup = MUSCLE_GROUPS.find(group => group.id === id);

  return muscleGroup ? muscleGroup.name : 'Не определена';
}