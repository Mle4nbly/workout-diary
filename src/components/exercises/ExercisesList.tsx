import type { Exercise } from "../../domain/types"
import { ExerciseItem } from "./ExerciseItem"

export const ExercisesList = ({ exercises }: { exercises: Exercise[] }) => {
  return (
    <ul className="exercises-list">
      {exercises.map((exercise) => <ExerciseItem key={exercise.id} exercise={exercise}/>)}
    </ul>
  )
}