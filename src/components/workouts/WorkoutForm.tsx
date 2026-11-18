import { useState } from "react"
import type { Workout } from "../../domain/types";

const validate = (name: string) => {
  const fieldErrors: { name: string | null } = { name: null };

  if (!name.trim()) fieldErrors.name = 'Обязательное поле';

  return fieldErrors;
}

export const WorkoutForm = ({ onSubmit, initValues, submitLabel }: {
  onSubmit: (date: Pick<Workout, 'name'>) => Promise<unknown>,
  submitLabel: string,
  initValues?: Partial<Omit<Workout, 'id'>>,
}) => {
  const [nameValue, setNameValue] = useState(initValues?.name ? initValues.name : '');
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();

    setSubmitted(true);

    const validationErrors = validate(nameValue);

    if (!validationErrors.name) {
      setError(null);
      setLoading(true);

      onSubmit({ name: nameValue.trim() })
        .catch((error) => {
          if (error instanceof Error) {
            setError(error.message);

            return;
          };

          setError('Неизвестная ошибка');
        })
        .finally(() => {
          setLoading(false)
        })
    }
  };

  const fieldErrors = submitted ? validate(nameValue) : null;

  return (
    <form noValidate className="workout-form" onSubmit={(e) => handleSubmit(e)}>
      {error && <div role="alert" className="error-container">{error}</div>}
      <div className="form-group">
        <label htmlFor="workout-name">Название</label>
        <div className="input-field">
          <input 
            id="workout-name"
            name="workout-name"
            value={nameValue}
            onChange={(e) => setNameValue(e.target.value)}
            type="text" 
            placeholder="Название тренировки"
            aria-invalid={Boolean(fieldErrors?.name)}
            aria-describedby={fieldErrors?.name ? 'workout-name-error' : undefined}
          />
        </div>
        {fieldErrors?.name && <div role="alert" id="workout-name-error" className="error-container">{fieldErrors.name}</div>}
      </div>
      <div className="form-actions">
        <button disabled={loading} className="btn btn--primary">{loading ? 'Сохранение...' : submitLabel}</button>
      </div>
    </form>
  );
}