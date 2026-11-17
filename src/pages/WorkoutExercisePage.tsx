import { useParams } from "react-router"
import { NotFoundPage } from "./NotFoundPage"
import { WorkoutExerciseView } from "../components/workout-exercise/WorkoutExerciseView";

export const WorkoutExercisePage = () => {
  const { id, workoutExerciseId } = useParams();

  if (!id || !workoutExerciseId) return <NotFoundPage />;

  return (
    <section className="workout-exercise-page">
      <WorkoutExerciseView key={id} id={id} workoutExerciseId={workoutExerciseId}/>
    </section>
  )
}