import { useState } from "react"
import type { WorkoutSet } from "../../domain/types"
import type { EditingSetType } from "./WorkoutSetsList";
import { WorkoutRpeForm } from "./WorkoutRpeForm";
import { WorkoutSetValues } from "./WorkoutSetValues";
import { WorkoutSetValuesForm } from "./WorkoutSetValuesForm";
import { WorkoutNoteForm } from "./WorkoutNoteForm";

export const WorkoutSetRow = ({index, workoutSet, editingSet, saving, onEdit, onClose, onSave, onDelete }: {
  index: number,
  workoutSet: WorkoutSet,
  editingSet: EditingSetType | null,
  saving: boolean,
  onEdit: (editingSet: EditingSetType) => void,
  onClose: () => void,
  onSave: (setData: WorkoutSet) => Promise<unknown>
  onDelete: (setId: WorkoutSet['id']) => Promise<unknown>
}) => {
  const [error, setError] = useState<string | null>(null);

  const editingMode = editingSet?.setId === workoutSet.id ? editingSet.mode : null;

  const handleEdit = (mode: EditingSetType['mode'], focusField?: EditingSetType['focusField']) => {
    if (editingMode === mode) { 
      onClose();

      return;
    }
    
    onEdit({
      setId: workoutSet.id,
      mode,
      focusField
    })
  };

  const handleDelete = () => {
    setError(null);

    onDelete(workoutSet.id)
      .catch((error) => {
        if (error instanceof Error) {
          setError(error.message);
          return;
        }

        setError('Неизвестная ошибка');
      })
  }

  const handleSave = (setData: Partial<WorkoutSet>) => {
    setError(null);

    return onSave({
      ...workoutSet,
      ...setData
    })
      .then(() => {
        onClose()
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
    <li>
      <div className="workout-set-row">
        <div className="workout-set-row__main">
          {editingMode === 'values' 
            ? <WorkoutSetValuesForm 
                initValues={{
                  weight: workoutSet.weight ?? 0,
                  reps: workoutSet.reps
                }}
                focusField={editingSet?.focusField ?? 'weight'}
                saving={saving}
                onSubmit={handleSave}       
                onClose={onClose}
              /> 
            : <WorkoutSetValues 
                workoutSet={workoutSet}
                listNumber={index + 1}
                saving={saving}
                onEdit={(focusField: 'weight' | 'reps') => handleEdit('values', focusField)}
              />
          }

          <button 
            aria-label={`Выбрать RPE ${workoutSet.rpe ? workoutSet.rpe : ''} в подходе ${index + 1}`}
            disabled={saving}
            className={`btn btn--${workoutSet.rpe ? 'primary' : 'secondary'}`}
            onClick={() => handleEdit('rpe')}
            aria-expanded={editingMode === 'rpe'}
          >
            {workoutSet.rpe 
              ? `RPE ${workoutSet.rpe}`
              : 'RPE'
            }
          </button>
          <button 
            aria-label={`${workoutSet.note ? 'Редактировать' : 'Добавить'} заметку в подходе ${index + 1}`}
            disabled={saving}
            className={`btn ${workoutSet.note ? 'btn--primary' : 'btn--secondary'}`}
            onClick={() => handleEdit('note')}
            aria-expanded={editingMode === 'note'}
          >
            Заметка
          </button>
          <button
            className="btn btn--danger"
            aria-label={`Удалить подход ${index + 1}`}
            disabled={saving}
            onClick={handleDelete}
          >
            Удалить
          </button>
        </div>

        {editingMode === 'rpe' && <WorkoutRpeForm 
            initValue={workoutSet.rpe}
            saving={saving}
            onSelect={(rpeData: WorkoutSet['rpe']) => handleSave({rpe: rpeData})}
        />}

        {editingMode === 'note' && <WorkoutNoteForm 
          initValue={workoutSet.note}
          label={`Заметка для ${index + 1} подхода`}
          saving={saving}
          onSubmit={(noteData: WorkoutSet['note']) => handleSave({note: noteData})}
          onClose={onClose}
        />}

        {error && <div role="alert" className="error-container">{error}</div>}
      </div>
    </li>
  )
}