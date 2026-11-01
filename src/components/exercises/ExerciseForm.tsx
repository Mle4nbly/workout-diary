import { useState } from "react";
import type { Exercise, MuscleGroup } from "../../domain/types";
import { MUSCLE_GROUPS } from "../../domain/muscleGroups";

const validate = (name: string, muscleGroup: MuscleGroup['id'] | '') => {
  const fieldErrors: {
    name: string | null, 
    muscleGroup: string | null,
  } = { name: null, muscleGroup: null };

  if (!name.trim()) fieldErrors.name = 'Обязательное поле';

  if (!muscleGroup) fieldErrors.muscleGroup = 'Выберите группу мышц';

  return fieldErrors;
}

export const ExerciseForm = ({ onSubmit }: { 
  onSubmit: (data: Omit<Exercise, 'id'>) => Promise<unknown>
}) => {
  const [nameValue, setNameValue] = useState('');
  const [muscleGroupValue, setMuscleGroupValue] = useState<MuscleGroup['id'] | ''>('')
  const [submitted, setSubmitted] = useState(false);

  const [creating, setCreating] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);

    const validationErrors = validate(nameValue, muscleGroupValue);

    if (!validationErrors.name && !validationErrors.muscleGroup) {
      setSubmitError(null);
      setCreating(true);

      onSubmit({ name: nameValue.trim(), muscleGroupId: muscleGroupValue as MuscleGroup['id']})
        .then(() => {
          setNameValue('');
          setMuscleGroupValue('');
          setSubmitted(false);
        })
        .catch((error) => {
          if (error instanceof Error) {
            setSubmitError(error.message);
            return;
          }

          setSubmitError('Неизвестная ошибка');
        })
        .finally(() => {
          setCreating(false);
        })
    }
  }

  const fieldErrors = submitted ? validate(nameValue, muscleGroupValue) : null;

  return (
    <form noValidate className="exercise-form" onSubmit={(e) => handleSubmit(e)}>
      {submitError && <div role="alert" className="error-container">{submitError}</div>}
      <div className="form-group">
        <label htmlFor="name">Название</label>
        <div className="input-field">
          <input 
            id="name" 
            name="name" 
            type="text" 
            value={nameValue} 
            onChange={(e) => setNameValue(e.target.value)}
            aria-invalid={Boolean(fieldErrors?.name)}
            aria-describedby={fieldErrors?.name ? 'name-error' : undefined}
          />
        </div>
        {fieldErrors?.name && <div role="alert" id="name-error" className="error-container">{fieldErrors.name}</div>}
      </div>
      <div className="form-group">
        <label htmlFor="muscle-group">Группа мышц</label>
        <div className="select-field">
          <select 
            id="muscle-group" 
            name="muscle-group"
            value={muscleGroupValue}
            onChange={(e) => setMuscleGroupValue(e.target.value as MuscleGroup['id'])}
            aria-invalid={Boolean(fieldErrors?.muscleGroup)}
            aria-describedby={fieldErrors?.muscleGroup ? 'muscle-group-error' : undefined}
          >
            <option value="">Выберите группу</option>
            {MUSCLE_GROUPS.map((group) => <option key={group.id} value={group.id}>{group.name}</option>)}
          </select>
        </div>
        {fieldErrors?.muscleGroup && <div role="alert" id="muscle-group-error" className="error-container">{fieldErrors.muscleGroup}</div>}
      </div>
      <button disabled={creating} className="btn">{creating ? 'Создание...' : 'Создать'}</button>
    </form>
  )
}