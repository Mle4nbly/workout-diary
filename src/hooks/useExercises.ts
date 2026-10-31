import { useCallback, useEffect, useState } from "react";
import type { Exercise } from "../domain/types";
import { getExercises, createExercise } from "../api/exercises";

export const useExercises = () => {
  const [exercises, setExercises] = useState<Exercise[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const loadExercises = useCallback((signal?: AbortSignal) => {
    getExercises(signal)
      .then((exercises) => {
        if (!signal?.aborted) setExercises(exercises);
      })
      .catch((error) => {

        if (!(error instanceof Error)) {
          return;
        }

        if (error.name === 'AbortError') {
          return;
        }

        setError(error.message);
      })
      .finally(() => {
        if (!signal?.aborted) setLoading(false);
      })
  }, [])

  const addExercise = (data: Omit<Exercise, 'id'>) => {
    return createExercise(data);
  }

  useEffect(() => {
    const controller = new AbortController();

    loadExercises(controller.signal);

    return () => controller.abort();
  }, [loadExercises])

  return { exercises, loading, error, addExercise };
}