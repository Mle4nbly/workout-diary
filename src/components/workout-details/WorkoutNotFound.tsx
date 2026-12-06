import { Link } from "react-router";

export const WorkoutNotFound = () => {
  return (
    <div className="not-found workout-not-found">
      <p>Тренировка не найдена</p>
      <Link className="btn btn--primary" to="/workouts">Список тренировок</Link>
    </div>
  )
}