import { getExerciseName } from "../../domain/exercises";
import type { Exercise, WorkoutExercise } from "../../domain/types"
import { WorkoutExerciseItem } from "./WorkoutExerciseItem";

export const WorkoutExercisesList = ({ workoutExercises, exercises, saving, onDelete }: { 
  workoutExercises: WorkoutExercise[], 
  exercises: Exercise[],
  saving: boolean,
  onDelete: (workoutExerciseId: WorkoutExercise['id']) => Promise<unknown>
}) => {

  if (!workoutExercises.length) return <p>Упражнений нет</p>;

  return (
    <div className="workout-exercises-list">
      <ol>
        {workoutExercises.map(workoutExercise => 
          <WorkoutExerciseItem 
            key={workoutExercise.id}
            workoutExercise={workoutExercise} 
            saving={saving}
            exerciseName={getExerciseName(exercises, workoutExercise.exerciseId)} 
            onDelete={onDelete}
          />
        )}
      </ol>
    </div>
  )
}