import { useId, useState } from "react"
import type { WorkoutExercise } from "../../domain/types"

export const WorkoutNoteForm = ({initValue, saving, label, onSubmit, onClose}: {
  initValue?: string,
  label: string,
  saving: boolean,
  onSubmit: (noteData: WorkoutExercise['note']) => Promise<unknown>
  onClose: () => void
}) => {
  const id = useId();

  const [value, setValue] = useState<string>(initValue ? initValue : '');

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    onSubmit(value.trim() ? value.trim() : undefined)
  }

  const blocked = (!value.trim() && !initValue) || value.trim() === initValue;

  return (
    <form
      className="note-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <div className="textarea-field">
        <textarea 
          aria-label={label}
          maxLength={255}
          placeholder="Что думаете?"
          disabled={saving}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-describedby={value.length > 199 ? `${id}-length-limit` : undefined}
        >
        </textarea>
        <div className="textarea-field__actions">
          {value.length > 199 && 
            <span 
              id={`${id}-length-limit`}
              className={`textarea-field__limit ${value.length === 255 ? 'textarea-field__limit--danger' : ''}`}
            >
              {`${value.length}/255`}
            </span>
          }
          <button 
            className="btn btn--primary" 
            disabled={saving || blocked}
          >
            Подтвердить
          </button>
          <button 
            type="button" 
            className="btn btn--secondary" 
            disabled={saving}
            onClick={onClose}
          >
            Отменить
          </button>
        </div>
      </div>
    </form>
  )
}