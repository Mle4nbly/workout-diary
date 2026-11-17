import { useParams } from "react-router"
import { WorkoutView } from "../components/workout-details/WorkoutView";
import { NotFoundPage } from "./NotFoundPage";

export const WorkoutPage = () => {
  const { id } = useParams();

  if (!id) return <NotFoundPage />;

  return (
    <section className="workout-page">
      <WorkoutView key={id} id={id}/>
    </section>
  )
}