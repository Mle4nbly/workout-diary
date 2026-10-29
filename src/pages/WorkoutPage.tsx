import { useParams } from "react-router"

export const WorkoutPage = () => {
  const { id } = useParams();

  return (
    <h1>
      Тренировка - {id}
    </h1>
  )
}