import { useState } from "react";
import type { WorkoutExercise, WorkoutSet } from "../../domain/types"
import { WorkoutSetItem } from "./WorkoutSetItem";
import { WorkoutSetForm } from "./WorkoutSetForm";

export const WorkoutSetsList = ({workoutExercise, loading, onEdit, onDelete}: {
  workoutExercise: WorkoutExercise,
  loading: boolean,
  onEdit: (setData: WorkoutSet) => Promise<unknown>,
  onDelete: (setId: WorkoutSet['id']) => Promise<unknown>
}) => {
  const [editingSetId, setEditingSetId] = useState<WorkoutSet['id'] | null>(null);
  const [focusField, setFocusField] = useState<'weight' | 'reps' | 'rpe'>('weight');

  if (!workoutExercise.sets.length) return <p>Подходов не добавлено</p>;

  const handleEdit = (setId: WorkoutSet['id'], focusField: 'weight' | 'reps' | 'rpe') => {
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
                loading={loading}
                initValues={{
                  weight: set.weight ?? 0,
                  reps: set.reps,
                  rpe: set.rpe
                }}
                focusField={focusField}
              />
            : <WorkoutSetItem
                listNumber={index + 1} 
                workoutSet={set} 
                loading={loading}
                onEdit={(focusField: 'weight' | 'reps' | 'rpe') => handleEdit(set.id, focusField)}
                onDelete={onDelete}
              />
          }
          </li>
        )}
      </ol>
    </div>
  )
}