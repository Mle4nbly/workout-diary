import { useCallback, useEffect, useRef, useState } from "react";
import type { Exercise } from "../domain/types";
import { getExercises, createExercise, deleteExercise, updateExercise } from "../api/exercises";

export const useExercises = () => {
  const [exercises, setExercises] = useState<Exercise[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const abortRef = useRef<null | AbortController>(null)

  const loadExercises = useCallback((signal?: AbortSignal) => {
    getExercises(signal)
      .then((exercises) => {
        if (!signal?.aborted) setExercises(exercises);
      })
      .catch((error) => {

        if (!(error instanceof Error)) {
          setError('Неизвестная ошибка');
          return;
        };

        if (error.name === 'AbortError') return;

        setError(error.message);
      })
      .finally(() => {
        if (!signal?.aborted) setLoading(false);
      })
  }, [])

  const reload = () => {
    abortRef.current?.abort();

    const controller = new AbortController();
    abortRef.current = controller;

    setError(null);
    setLoading(true);
    loadExercises(controller.signal);
  }

  const addExercise = (data: Omit<Exercise, 'id'>) => {
    return createExercise(data).then((exercise) => {
      setExercises((prev) => [...prev, exercise])
    });
  }

  const removeExercise = (exerciseId: Exercise['id']) => {
    return deleteExercise(exerciseId).then(() => {
      setExercises((prev) => prev.filter((exercise) => exercise.id !== exerciseId));
    })
  }

  const editExercise = (exerciseId: Exercise['id'], data: Omit<Exercise, 'id'>) => {
    return updateExercise(exerciseId, data).then((updateData) => {
      setExercises((prev) => prev.map((exercise) => exercise.id === exerciseId ? updateData : exercise));
    })
  }

  useEffect(() => {
    const controller = new AbortController();
    abortRef.current = controller;

    loadExercises(controller.signal);

    return () => abortRef?.current?.abort();
  }, [loadExercises])

  return { exercises, loading, error, addExercise, reload, removeExercise, editExercise };
}