import type { Exercise } from "../domain/types"
import { request } from "./http"

export const getExercises = (signal?: AbortSignal) => 
  request<Exercise[]>('exercises', { signal })

export const createExercise = (data: Omit<Exercise, 'id'>) => 
  request<Exercise>('exercises', { method: "POST", body: data })

export const updateExercise = (id: Exercise['id'], data: Partial<Omit<Exercise, 'id'>>) => 
  request<Exercise>(`exercises/${id}`, { method: "PATCH", body: data })

export const deleteExercise = (id: Exercise['id']) => 
  request<void>(`exercises/${id}`, { method: "DELETE" })