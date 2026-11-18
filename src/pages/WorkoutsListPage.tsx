import { Link } from "react-router";
import { WorkoutsList } from "../components/workouts/WorkoutsList";
import { useWorkouts } from "../hooks/useWorkouts"

export const WorkoutsListPage = () => {
  const { workouts, loading, error } = useWorkouts();

  let content;
  
  if (loading) content = <p>Загрузка...</p>;
  
  else if (error) content = <div className="error-container" role="alert">Ошибка: {error}</div>;
  
  else if (!workouts.length) content = <p>Тренировок не найдено</p>;
  
  else content = <WorkoutsList workouts={workouts}/>;

  return (
    <section className="workouts-list-page">
      <div className="workouts-list-page__actions">
        <Link className="btn btn--primary" to="/workouts/new">Создать тренировку</Link>
      </div>
      <h1>Список тренировок</h1>
      {content}
    </section>
  )
}