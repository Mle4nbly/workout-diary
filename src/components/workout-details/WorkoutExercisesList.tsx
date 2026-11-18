import { getExerciseName } from "../../domain/exercises";
import type { Exercise, WorkoutExercise } from "../../domain/types"
import { WorkoutExerciseItem } from "./WorkoutExerciseItem";

export const WorkoutExercisesList = ({ workoutExercises, exercises, onDelete }: { 
  workoutExercises: WorkoutExercise[], 
  exercises: Exercise[],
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
            exerciseName={getExerciseName(exercises, workoutExercise.exerciseId)} 
            onDelete={onDelete}
          />
        )}
      </ol>
    </div>
  )
}