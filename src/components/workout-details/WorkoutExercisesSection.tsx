import { useState } from "react";
import type { Exercise, Workout, WorkoutExercise } from "../../domain/types";
import { useExercises } from "../../hooks/useExercises"
import { WorkoutExercisesList } from "./WorkoutExercisesList"
import { WorkoutExerciseForm } from "./WorkoutExerciseForm";
import { addExercise, removeExercise } from "../../domain/workout";

export const WorkoutExercisesSection = ({ workout, saving, onSave }: { 
  workout: Workout,
  saving: boolean,
  onSave: (workoutData: Workout) => Promise<unknown>
}) => {
  const { exercises, loading, error } = useExercises();

  const [isEditing, setIsEditing] = useState(false);

  const handleAdd = (exerciseId: Exercise['id']) => {
    const workoutExercise: WorkoutExercise = {
      id: crypto.randomUUID(),
      exerciseId,
      sets: [],
    };

    return onSave(addExercise(workout, workoutExercise));
  }

  const handleDelete = (workoutExerciseId: WorkoutExercise['id']) => {
    return onSave(removeExercise(workout, workoutExerciseId));
  };

  let content;

  if (loading) content = <p>Загрузка...</p>

  else if (error) content = <div className="error-container" role="alert">Ошибка: {error}</div>

  else content = <>
    <WorkoutExercisesList workoutExercises={workout.exercises} exercises={exercises} saving={saving} onDelete={handleDelete}/>
    {!isEditing && <button 
        className="btn btn--secondary" 
        disabled={saving}
        onClick={() => setIsEditing(true)}
      >
        Добавить упражнение
      </button>}
    {isEditing && <WorkoutExerciseForm exercises={exercises} saving={saving} onAdd={handleAdd} onClose={() => setIsEditing(false)}/>}
  </>

  return (
    <section className="workout-exercises-section">
      <h2>Список упражнений</h2>
      <div className="workout-exercises-section__content">
        {content}
      </div>
    </section>
  )
}