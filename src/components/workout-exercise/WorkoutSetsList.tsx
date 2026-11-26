import { useState } from "react";
import type { WorkoutExercise, WorkoutSet } from "../../domain/types"
import { WorkoutSetItem } from "./WorkoutSetItem";
import { WorkoutSetForm } from "./WorkoutSetForm";
import { NoteForm } from "./NoteForm";

export const WorkoutSetsList = ({workoutExercise, saving, onEdit, onDelete}: {
  workoutExercise: WorkoutExercise,
  saving: boolean,
  onEdit: (setData: WorkoutSet) => Promise<unknown>,
  onDelete: (setId: WorkoutSet['id']) => Promise<unknown>
}) => {
  const [editingSet, setEditingSet] = useState<{setId: WorkoutSet['id'], mode: 'note' | 'values'} | null>(null);
  const [focusField, setFocusField] = useState<'weight' | 'reps' | 'rpe'>('weight');

  if (!workoutExercise.sets.length) return <p>Подходов не добавлено</p>;

  const handleEdit = (setId: WorkoutSet['id'], mode: 'note' | 'values', focusField?: 'weight' | 'reps' | 'rpe') => {
    setEditingSet(prev => 
      prev?.setId === setId && prev.mode === mode
      ? null
      : { setId, mode }
    );

    if (focusField) setFocusField(focusField);
  }

  return (
    <div className="workout-sets-list">
      <ol>
        {workoutExercise.sets.map((set, index) => <li key={set.id}>
          {editingSet?.setId === set.id && editingSet.mode === 'values'
            ? <WorkoutSetForm 
                onEdit={(setData) => onEdit({...set, ...setData})}
                onClose={() => setEditingSet(null)}
                saving={saving}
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
                saving={saving}
                onEdit={(mode: 'note' | 'values', focusField?: 'weight' | 'reps' | 'rpe') => handleEdit(set.id, mode, focusField)}
                onDelete={onDelete}
              />
          }
          {editingSet?.setId === set.id && editingSet.mode === 'note'
            && <NoteForm
                  label={`Заметка к подходу ${index + 1}`}
                  initValue={set.note}
                  saving={saving}
                  onSubmit={(noteData: WorkoutSet['note']) => onEdit({...set, note: noteData})}
                  onClose={() => setEditingSet(null)}
                />
          }
          </li>
        )}
      </ol>
    </div>
  )
}