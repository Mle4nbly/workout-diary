import type { Workout } from "../../domain/types"

export const WorkoutHeader = ({ workout }: { workout: Workout }) => {
  return (
    <div className="workout-header">
      <div className="workout-header__status">
        Статус: {workout.finishedAt ? 'Завершена' : 'Продолжается'}
      </div>

      <div className="workout-header__date">
        <span>Дата начала: {
          new Date(workout.startedAt).toLocaleString("ru-RU")
        }</span>
        <span>Дата окончания: { workout.finishedAt
          ? new Date(workout.finishedAt).toLocaleString("ru-RU")
          : 'Не завершена'
        }</span>
      </div>
    </div>
  )
}