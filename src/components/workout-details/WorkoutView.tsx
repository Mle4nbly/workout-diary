import { Link } from "react-router";
import { useWorkout } from "../../hooks/useWorkout"
import { WorkoutExercisesSection } from "./WorkoutExercisesSection";
import { WorkoutHeader } from "./WorkoutHeader";

export const WorkoutView = ({ id }: { id: string }) => {
  const { workout, loading, error, notFound, saveWorkout } = useWorkout(id);

  let content;

  if (loading) content = <p>Загрузка...</p>;

  else if (error) content = <div className="error-container" role="alert">Ошибка: {error}</div>;

  else if (notFound || !workout) content = <div className="not-found__container">
    <span>Тренировка не найдена</span>
    <Link to="/workouts">Список тренировок</Link>
  </div>;

  else content = <>
    <h1 className="workout-card__title">{workout.name}</h1>
    <div className="workout-card__content">
      <WorkoutHeader workout={workout}/>
      <WorkoutExercisesSection workout={workout} onChange={saveWorkout}/>
    </div>
  </>

  return (
    <div className="workout-card">
      {content}
    </div>
  )
}