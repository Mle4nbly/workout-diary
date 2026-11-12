import { Link } from "react-router";
import { useExercises } from "../../hooks/useExercises";
import { useWorkout } from "../../hooks/useWorkout"
import { WorkoutExercisesList } from "./WorkoutExercisesList";

export const WorkoutView = ({ id }: { id: string }) => {
  const { workout, loading, error, notFound } = useWorkout(id);
  const { exercises, loading: exercisesLoading, error: exercisesError } = useExercises();

  let content;

  if (loading || exercisesLoading) content = <p>Загрузка...</p>;

  else if (error) content = <div className="error-container" role="alert">Ошибка: {error}</div>;

  else if (notFound || !workout) content = <div className="not-found__container">
    <span>Тренировка не найдена</span>
    <Link to="/workouts">Список тренировок</Link>
  </div>;

  else content = <>
    <h1 className="workout-card__title">{workout.name}</h1>
    <div className="workout-card__content">

      <div className="workout-card__status">
        Статус: {workout.finishedAt ? 'Завершена' : 'Продолжается'}
      </div>

      <div className="workout-card__date">
        <span>Дата начала: {
          new Date(workout.startedAt).toLocaleString("ru-RU")
        }</span>
        <span>Дата окончания: { workout.finishedAt
          ? new Date(workout.finishedAt).toLocaleString("ru-RU")
          : 'Не завершена'
        }</span>
      </div>

      <div className="workout-card__exercises">
        <span>Список упражнений:</span>
        { exercisesError
          ? <div className="error-container" role="alert">Ошибка: {exercisesError}</div>
          : <WorkoutExercisesList workoutExercises={workout.exercises} exercises={exercises}/>
        }
      </div>

    </div>
  </>

  return (
    <div className="workout-card">
      {content}
    </div>
  )
}