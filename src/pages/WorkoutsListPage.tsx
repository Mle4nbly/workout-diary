import { WorkoutsList } from "../components/workouts/WorkoutsList";
import { useWorkouts } from "../hooks/useWorkouts"

export const WorkoutsListPage = () => {
  const { workouts, loading, error } = useWorkouts();

  let content;
  
  if (loading) content = <p>Загрузка...</p>;
  
  else if (error) content = <>
    <div className="error-container">
      <p role="alert">Ошибка: {error}</p>
    </div>
  </>
  
  else if (!workouts.length) content = <p>Тренировок не найдено</p>;
  
  else content = <WorkoutsList workouts={workouts}/>;

  return (
    <section className="workouts-section">
      <h1>Список тренировок</h1>
      {content}
    </section>
  )
}