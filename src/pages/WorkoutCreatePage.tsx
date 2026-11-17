import { useNavigate } from "react-router"
import { createWorkout } from "../api/workouts"
import { WorkoutForm } from "../components/workouts/WorkoutForm"
import type { Workout } from "../domain/types"

export const WorkoutCreatePage = () => {
  const navigate = useNavigate();

  const workoutDate = new Date().toLocaleDateString("ru-RU", {
    day: 'numeric',
    month: 'long'
  });

  const handleCreate = (date: Pick<Workout, 'name'>) => {
    const startedAt = new Date().toISOString();

    return createWorkout({ name: date.name, exercises: [], startedAt }).then((workout) => {
      navigate(`/workouts/${workout.id}`, { replace: true });
    });
  };

  return (
    <section className="workout-create-page">
      <WorkoutForm 
        onSubmit={handleCreate} 
        submitLabel="Начать"
        initValues={{
          name: `Тренировка ${workoutDate}`
        }}
      />
    </section>
  )
}