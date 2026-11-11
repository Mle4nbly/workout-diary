import type { Workout } from "../domain/types";
import { request } from "./http";

export const getWorkouts = (signal?: AbortSignal) =>
  request<Workout[]>('workouts', { signal });

export const getWorkout = (id: Workout['id'], signal?: AbortSignal) =>
  request<Workout>(`workouts/${id}`, { signal });

export const createWorkout = (data: Omit<Workout, 'id'>) => 
  request<Workout>('workouts', { method: "POST", body: data });

export const updateWorkout = (id: Workout['id'], data: Partial<Omit<Workout, 'id'>>) =>
  request<Workout>(`workouts/${id}`, { method: "PATCH", body: data });

export const deleteWorkout = (id: Workout['id']) => 
  request<void>(`workouts/${id}`, { method: "DELETE" });