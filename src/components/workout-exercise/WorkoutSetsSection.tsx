import { useState } from "react";
import type { Workout, WorkoutExercise, WorkoutSet } from "../../domain/types"
import { addSet } from "../../domain/workout"
import { WorkoutSetsList } from "./WorkoutSetsList";
import { WorkoutSetForm } from "./WorkoutSetForm";

export const WorkoutSetsSection = ({workout, workoutExercise, onChange}: {
  workout: Workout,
  workoutExercise: WorkoutExercise,
  onChange: (workoutData: Workout) => Promise<unknown>,
}) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleAdd = (workoutSet: Omit<WorkoutSet, 'id'>) => {
    return onChange(addSet(workout, workoutExercise.id, {
      id: crypto.randomUUID(),
      ...workoutSet
    }));
  };

  return (
    <section aria-label="Список подходов" className="workout-sets-section">
      <WorkoutSetsList isEditing={isEditing} sets={workoutExercise.sets}/>
      {!isEditing && <button className="btn btn--primary" onClick={() => setIsEditing(true)}>Добавить подход</button>}
      {isEditing && 
        <WorkoutSetForm 
          onAdd={handleAdd} 
          onClose={() => setIsEditing(false)} 
          initValues={
            workoutExercise.sets.length ? {
              weight: workoutExercise.sets.at(-1)?.weight ?? 0,
              reps: workoutExercise.sets.at(-1)?.reps ?? 0
            } : {weight: 0, reps: 0}
          }
      />}
    </section>
  )
}