import { useState } from "react";
import type { WorkoutExercise, WorkoutSet } from "../../domain/types"
import { WorkoutSetItem } from "./WorkoutSetItem";
import { WorkoutSetForm } from "./WorkoutSetForm";

export const WorkoutSetsList = ({workoutExercise, onEdit}: {
  workoutExercise: WorkoutExercise,
  onEdit: (setData: WorkoutSet) => Promise<unknown>,
}) => {
  const [editingSetId, setEditingSetId] = useState<WorkoutSet['id'] | null>(null);
  const [focusField, setFocusField] = useState<'weight' | 'reps'>('weight');

  if (!workoutExercise.sets.length) return <p>Подходов не добавлено</p>;

  const handleEdit = (setId: WorkoutSet['id'], focusField: 'weight' | 'reps') => {
    setEditingSetId(setId);
    setFocusField(focusField);
  }

  return (
    <div className="workout-sets-list">
      <ol>
        {workoutExercise.sets.map((set, index) => <li key={set.id}>
          {editingSetId === set.id 
            ? <WorkoutSetForm  
                onEdit={(setData) => onEdit({id: set.id, ...setData})}
                onClose={() => setEditingSetId(null)}
                initValues={{
                  weight: set.weight,
                  reps: set.reps
                }}
                focusField={focusField}
              />
            : <WorkoutSetItem
                listNumber={index + 1} 
                workoutSet={set} 
                onEdit={(focusField: 'weight' | 'reps') => handleEdit(set.id, focusField)}
              />
          }
          </li>
        )}
      </ol>
    </div>
  )
}