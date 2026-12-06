import type { Exercise } from "../../domain/types"
import { ExerciseItem } from "./ExerciseItem"

export const ExercisesList = ({ exercises, onDelete, onEdit }: { 
  exercises: Exercise[], 
  onDelete: (exerciseId: Exercise['id']) => Promise<unknown>,
  onEdit: (exerciseId: Exercise['id'], data: Omit<Exercise, 'id'>) => Promise<unknown>
}) => {
  return (
    <ul className="exercises-list">
      {exercises.map((exercise) => <ExerciseItem key={exercise.id} exercise={exercise} onDelete={onDelete} onEdit={onEdit}/>)}
    </ul>
  )
}