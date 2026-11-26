import { useEffect, useState } from "react";
import type { Workout } from "../domain/types";
import { getWorkout, updateWorkout } from "../api/workouts";
import { HttpError } from "../api/http";

export const useWorkout = (id: string) => {
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    getWorkout(id, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setWorkout(data);
      })
      .catch((error) => {
        if (error.name === 'AbortError') return;

        if (error instanceof HttpError && error.status === 404) return;

        if (error instanceof Error) {
          setError(error.message);

          return;
        };

        setError('Неизвестная ошибка');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      })

    return () => controller.abort();
  }, [id])

  const saveWorkout = (workoutData: Workout) => {
    setSaving(true);

    return updateWorkout(workoutData.id, workoutData)
      .then((workout) => {
        setWorkout(workout);
      })
      .finally(() => {
        setSaving(false);
      })
  }

  const notFound = !workout && !loading && !error;

  return { workout, loading, saving, error, notFound, saveWorkout };
}