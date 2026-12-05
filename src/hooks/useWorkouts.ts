import { useCallback, useEffect, useRef, useState } from "react";
import { getWorkouts, deleteWorkout } from "../api/workouts";
import type { Workout } from "../domain/types";

export const useWorkouts = () => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null)

  const abortRef = useRef<AbortController | null>(null)

  const loadWorkouts = useCallback((signal?: AbortSignal) => {
    getWorkouts(signal)
      .then((data) => {
        if (!signal?.aborted) setWorkouts(data)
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

  useEffect(() => {
    const controller = new AbortController();
    abortRef.current = controller;

    loadWorkouts(controller.signal);

    return () => abortRef.current?.abort();
  }, [loadWorkouts])

  const removeWorkout = (id: Workout['id']) => {
    return deleteWorkout(id)
      .then(() => {
        setWorkouts((prev) => prev.filter((workout) => workout.id !== id))
      })
  }

  return { workouts, loading, error, removeWorkout };
}