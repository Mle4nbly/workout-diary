import { useState } from "react";
import type { WorkoutExercise, WorkoutSet } from "../../domain/types"
import { WorkoutSetRow } from "./WorkoutSetRow";

export type EditingSetType = { setId: WorkoutSet['id'], mode: 'note' | 'rpe' | 'values', focusField?: 'weight' | 'reps'  }

export const WorkoutSetsList = ({workoutExercise, saving, onSave, onDelete}: {
  workoutExercise: WorkoutExercise,
  saving: boolean,
  onSave: (setData: WorkoutSet) => Promise<unknown>,
  onDelete: (setId: WorkoutSet['id']) => Promise<unknown>
}) => {
  const [editingSet, setEditingSet] = useState<EditingSetType | null>(null);

  if (!workoutExercise.sets.length) return <p>Подходов не добавлено</p>;

  const handleEdit = (editingSet: EditingSetType) => {
    setEditingSet(editingSet)
  }

  return (
    <div className="workout-sets-list">
      <ol>
        {workoutExercise.sets.map((set, index) => 
          <WorkoutSetRow 
            key={set.id} 
            index={index} 
            editingSet={editingSet}
            workoutSet={set} 
            saving={saving}
            onEdit={handleEdit} 
            onClose={() => setEditingSet(null)} 
            onSave={onSave} 
            onDelete={onDelete}/>
        )}
      </ol>
    </div>
  )
}