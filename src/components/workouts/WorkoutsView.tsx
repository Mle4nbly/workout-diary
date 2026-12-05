import { Link } from "react-router";
import { useWorkouts } from "../../hooks/useWorkouts";
import { WorkoutsList } from "./WorkoutsList";

export const WorkoutsView = () => {
  const { workouts, loading, error, removeWorkout } = useWorkouts();
  
  let content;
  
  if (loading) content = <p>Загрузка...</p>;
  
  else if (error) content = <div className="error-container" role="alert">Ошибка: {error}</div>;
  
  else if (!workouts.length) content = <>
    <p>Тренировок не найдено</p>
  </>
  
  else content = <WorkoutsList workouts={workouts} onDelete={removeWorkout}/>;

  return (
    <div className="workouts-view">
      <h1>Список тренировок</h1>
      <div className="workouts-view__content">
        {content}
        <Link className="btn btn--primary" to="/workouts/new">Создать тренировку</Link>
      </div>
    </div>
  )
}