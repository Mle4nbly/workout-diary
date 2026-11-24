import { useState } from "react";
import type { Rpe, WorkoutSet } from "../../domain/types"

export const WorkoutSetForm = ({onEdit, onClose, loading, initValues, focusField}: {
  onEdit: (workoutSet: Omit<WorkoutSet, 'id'>) => Promise<unknown>,
  onClose: () => void,
  loading: boolean,
  initValues: {
    weight: number,
    reps: number,
    rpe: WorkoutSet['rpe']
  },
  focusField: 'weight' | 'reps' | 'rpe'
}) => {
  const [weightValue, setWeightValue] = useState('');
  const [repsValue, setRepsValue] = useState('');
  const [rpeValue, setRpeValue] = useState<WorkoutSet['rpe']>(initValues.rpe);

  const [rpeIsOpen, setRpeIsOpen] = useState(focusField === 'rpe');

  const [error, setError] = useState<string | null>(null)

  const weight = weightValue === '' ? initValues.weight : Number(weightValue.replace(',', '.'));
  const reps = repsValue === '' ? initValues.reps : Number(repsValue);  

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    onEdit({ weight, reps, rpe: rpeValue })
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
   
  const handleRpeChange = (rpe: Rpe) => {
    if (rpe === rpeValue) {
      setRpeValue(undefined);
      return;
    };

    setRpeValue(rpe);
  }

  const handleWeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (!/^\d*([.,]\d{0,2})?$/.test(value)) return;

    setWeightValue(value);
  }

  const handleRepsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    if (!/^\d*$/.test(value)) return;

    setRepsValue(value);
  }

  return (
    <form noValidate className="workout-set-form" onSubmit={(e) => handleSubmit(e)}>
      <div className="workout-set-form__values">
        <div className="input-field">
          <input
            disabled={loading}
            aria-label="Вес"
            name="weight"
            type="text"
            inputMode="decimal"
            placeholder={`${initValues.weight}`}
            value={weightValue}
            autoFocus={focusField === 'weight'}
            onChange={(e) => handleWeightChange(e)}
            onBlur={(e) => setWeightValue(e.target.value.replace(/[.,]$/, ''))}
          />
        </div>
        <span aria-hidden="true">кг</span>
        <span aria-hidden="true">X</span>

        <div className="input-field">
          <input
            disabled={loading}
            aria-label="Повторения"
            name="reps"
            type="text"
            inputMode="numeric" 
            placeholder={`${initValues.reps}`}
            value={repsValue}
            autoFocus={focusField === 'reps'}
            onChange={(e) => handleRepsChange(e)}
          />
        </div>

        <button 
          disabled={loading}
          type="button"
          aria-expanded={rpeIsOpen}
          className={`btn btn--${rpeValue ? 'primary' : 'secondary'}`}
          onClick={() => setRpeIsOpen((prev) => !prev)}
        >
          {rpeValue
            ? `RPE ${rpeValue}`
            : `RPE`
          }
        </button>

        <div className="form-actions">
          <button 
            disabled={loading} 
            className="btn btn--primary">
            {loading ? 'Сохранение...' : 'Подтвердить'}
          </button>

          <button 
            disabled={loading} 
            type="button" 
            className="btn btn--secondary" 
            onClick={onClose}
          >
            Отменить
          </button>
        </div>
      </div>

      { rpeIsOpen &&
        <div className="workout-set-form__rpe">
          {[6, 7, 8, 9, 10].map((rpe) => 
            <button 
              key={rpe}
              disabled={loading}
              aria-pressed={rpeValue === rpe}
              className="btn"
              onClick={() => handleRpeChange(rpe as Rpe)}
              type="button"
            >
              {rpe}
            </button>
          )}
        </div>
      }

      {error && <div role="alert" className="error-container">{error}</div>}
    </form>
  )
}