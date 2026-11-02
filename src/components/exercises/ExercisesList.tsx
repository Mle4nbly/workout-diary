import type { Exercise } from "../../domain/types"
import { ExerciseItem } from "./ExerciseItem"

export const ExercisesList = ({ exercises, onDelete }: { exercises: Exercise[], onDelete: (exerciseId: Exercise['id']) => Promise<unknown> }) => {
  return (
    <ul className="exercises-list">
      {exercises.map((exercise) => <ExerciseItem key={exercise.id} exercise={exercise} onDelete={onDelete}/>)}
    </ul>
  )
}