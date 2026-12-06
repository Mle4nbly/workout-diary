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
    <>
      {content}
    </>
  )
}