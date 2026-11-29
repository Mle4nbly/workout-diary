import { useState } from "react";
import type { WorkoutSet } from "../../domain/types"

export const WorkoutSetValuesForm = ({saving, initValues, focusField, onSubmit, onClose}: {
  initValues: {
    weight: number,
    reps: number
  },
  focusField: 'weight' | 'reps',
  saving: boolean,
  onSubmit: (setData: Omit<WorkoutSet, 'id' | 'rpe' | 'note'>) => Promise<unknown>,
  onClose: () => void,
}) => {
  const [weightValue, setWeightValue] = useState('');
  const [repsValue, setRepsValue] = useState('');

  const weight = weightValue === '' ? initValues.weight : Number(weightValue.replace(',', '.'));
  const reps = repsValue === '' ? initValues.reps : Number(repsValue);  

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    onSubmit({ weight, reps })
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
            disabled={saving}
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
            disabled={saving}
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
        <div className="form-actions">
          <button 
            disabled={saving} 
            className="btn btn--primary">
            {saving ? 'Сохранение...' : 'Подтвердить'}
          </button>

          <button 
            disabled={saving} 
            type="button" 
            className="btn btn--secondary" 
            onClick={onClose}
          >
            Отменить
          </button>
        </div>
      </div>
    </form>
  )
}