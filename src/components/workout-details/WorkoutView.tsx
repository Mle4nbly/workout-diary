import { useWorkout } from "../../hooks/useWorkout"
import { WorkoutExercisesSection } from "./WorkoutExercisesSection";
import { WorkoutHeader } from "./WorkoutHeader";
import { WorkoutNotFound } from "./WorkoutNotFound";

export const WorkoutView = ({ id }: { id: string }) => {
  const { workout, loading, error, notFound, saveWorkout } = useWorkout(id);

  let content;

  if (loading) content = <p>Загрузка...</p>;

  else if (error) content = <div className="error-container" role="alert">Ошибка: {error}</div>;

  else if (notFound || !workout) content = <WorkoutNotFound />

  else content = <>
    <h1>{workout.name}</h1>
    <div className="workout-view__content">
      <WorkoutHeader workout={workout}/>
      <WorkoutExercisesSection workout={workout} onChange={saveWorkout}/>
    </div>
  </>

  return (
    <div className="workout-view">
      {content}
    </div>
  )
}