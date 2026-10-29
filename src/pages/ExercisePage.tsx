import { useParams } from "react-router"

export const ExercisePage = () => {
  const { id } = useParams();

  return (
    <h1>
      Упражнение: {id}
    </h1>
  )
}