import { Link } from "react-router"
import type { Workout, WorkoutExercise } from "../../domain/types"
import { editExerciseNote } from "../../domain/workout"
import { WorkoutNoteForm } from "./WorkoutNoteForm"
import { useState } from "react"

export const WorkoutExerciseHeader = ({workout, workoutExercise, workoutExerciseName, saving, onSave}: {
  workout: Workout,
  workoutExercise: WorkoutExercise,
  workoutExerciseName: string,
  saving: boolean,
  onSave: (workoutData: Workout) => Promise<unknown>
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState<string | null>(null)

  const handleSave = (noteData: WorkoutExercise['note']) => {
    setError(null)

    return onSave(editExerciseNote(workout, workoutExercise.id, noteData))
      .then(() => {
        setIsEditing(false);
      })
      .catch((error) => {
        if (error instanceof Error) {
          setError(error.message);
          return;
        }

        setError('Неизвестная ошибка');
      })
  }

  return (
    <header className="workout-exercise-header">
      <h1>{workoutExerciseName}</h1>
      <Link className="btn btn--secondary" to={`/workouts/${workout.id}`}>Вернуться</Link>
      <button 
        disabled={saving} 
        aria-expanded={isEditing}
        className={`btn ${workoutExercise.note ? "btn--primary" : "btn--secondary"}`} 
        onClick={() => {setIsEditing(prev => !prev)}}
      >
        Заметка
      </button>
      {isEditing && <WorkoutNoteForm
        label="Заметка к упражнению"
        saving={saving}
        initValue={workoutExercise.note}
        onSubmit={handleSave}
        onClose={() => setIsEditing(false)}
      />}
      {error && <div role="alert" className="error-container">{error}</div>}
    </header>
  )
}