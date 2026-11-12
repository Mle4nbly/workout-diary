import { useParams } from "react-router"
import { WorkoutView } from "../components/workout-details/WorkoutView";

export const WorkoutPage = () => {
  const { id } = useParams();

  if (!id) return <p>Не найдено</p>;

  return (
    <section className="workout-section">
      <WorkoutView key={id} id={id}/>
    </section>
  )
}