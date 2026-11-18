import { Link } from "react-router";
import type { Workout } from "../../domain/types";

export const WorkoutsList = ({ workouts }: { workouts: Workout[] }) => {
  return (
    <div className="workouts-list">
      <ul>
        { 
          [...workouts]
            .sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt))
            .map(({ id, name, startedAt, finishedAt }) => 
              <li key={id}>
                <Link to={`/workouts/${id}`}>{ name } - { new Date(startedAt).toLocaleDateString('ru-RU') } - { finishedAt ? 'Завершена' : 'Продолжается...' }</Link>
              </li>
            ) 
        }
      </ul>
    </div>
  )
}