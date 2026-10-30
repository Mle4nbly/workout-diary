import type { Exercise } from "../../domain/types"
import { Link } from "react-router"

export const ExercisesList = ({ exercises }: { exercises: Exercise[] }) => {
  return (
    <ul className="exercises-list">
      {exercises.map(({ id, name }) => <li key={id}>
        <Link to={`/exercises/${id}`}>{name}</Link>
      </li>)}
    </ul>
  )
}