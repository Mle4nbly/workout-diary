import { useState } from "react";
import type { WorkoutSet } from "../../domain/types"

export const WorkoutSetForm = ({onEdit, onClose, initValues, focusField}: {
  onEdit: (workoutSet: Omit<WorkoutSet, 'id'>) => Promise<unknown>,
  onClose: () => void,
  initValues: {
    weight: number,
    reps: number
  },
  focusField: 'weight' | 'reps'
}) => {
  const [weightValue, setWeightValue] = useState('');
  const [repsValue, setRepsValue] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null)

  const weight = weightValue === '' ? initValues.weight : Number(weightValue.replace(',', '.'));
  const reps = repsValue === '' ? initValues.reps : Number(repsValue);  

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    setError(null);
    setLoading(true);

    onEdit({ weight,reps })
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
      .finally(() => {
        setLoading(false);
      })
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
      <div className="input-field">
        <input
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
        <span>кг</span>
      </div>
      <span>X</span>
      <div className="input-field">
        <input
          aria-label="Повторы"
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
          disabled={loading} 
          className="btn btn--primary">
          {loading ? 'Сохранение...' : 'Подтвердить'}
        </button>
        <button disabled={loading} type="button" className="btn btn--secondary" onClick={onClose}>X</button>
      </div>

      {error && <div role="alert" className="error-container">{error}</div>}
    </form>
  )
}