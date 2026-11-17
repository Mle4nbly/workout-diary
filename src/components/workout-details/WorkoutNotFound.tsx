import { Link } from "react-router";

export const WorkoutNotFound = () => {
  return (
    <div className="not-found workout-not-found">
      <span>Тренировка не найдена</span>
      <Link to="/workouts">Список тренировок</Link>
    </div>
  )
}