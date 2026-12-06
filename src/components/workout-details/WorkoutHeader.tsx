import type { Workout } from "../../domain/types"

export const WorkoutHeader = ({ workout }: { workout: Workout }) => {
  return (
    <div className="workout-header">
      <h1>{workout.name}</h1>

      <div className="workout-header__info">
        <span>
          Статус: {workout.finishedAt ? 'Завершена' : 'Продолжается'}
        </span>

        <span>
          Дата начала: {
            new Date(workout.startedAt).toLocaleString("ru-RU")
          }
        </span>
        <span>
          Дата окончания: { workout.finishedAt
            ? new Date(workout.finishedAt).toLocaleString("ru-RU")
            : 'Не завершена'
          }
        </span>
      </div>
    </div>
  )
}