import { useId, useState } from "react"
import type { WorkoutExercise } from "../../domain/types"

export const NoteForm = ({initValue, saving, label, onSubmit, onClose}: {
  initValue?: string,
  saving: boolean,
  label: string,
  onSubmit: (noteData: WorkoutExercise['note']) => Promise<unknown>,
  onClose: () => void
}) => {
  const id = useId();

  const [value, setValue] = useState<string>(initValue ? initValue : '');

  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    setError(null);

    onSubmit(value.trim() ? value.trim() : undefined)
      .then(() => {
        onClose();
      })
      .catch((error) => {
        if (error instanceof Error) {
          setError(error.message);
          return;
        }

        setError('Неизвестная ошибка');
      })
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
      {error && <div role="alert" className="error-container">{error}</div>}
    </form>
  )
}