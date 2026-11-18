import { useId, useState } from "react";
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
};

export const ExerciseForm = ({ onSubmit, onClose, initValues, submitLabel }: {
  onSubmit: (data: Omit<Exercise, 'id'>) => Promise<unknown>;
  onClose?: () => void;
  submitLabel: string;
  initValues?: Omit<Exercise, 'id'>;
}) => {
  const id = useId();

  const [nameValue, setNameValue] = useState(initValues ? initValues.name : '');
  const [muscleGroupValue, setMuscleGroupValue] = useState<MuscleGroup['id'] | ''>(initValues ? initValues.muscleGroupId : '')
  const [submitted, setSubmitted] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSubmitted(true);

    const validationErrors = validate(nameValue, muscleGroupValue);

    if (!validationErrors.name && !validationErrors.muscleGroup) {
      setError(null);
      setLoading(true);

      onSubmit({ name: nameValue.trim(), muscleGroupId: muscleGroupValue as MuscleGroup['id']})
        .then(() => {
          setNameValue('');
          setMuscleGroupValue('');
          setSubmitted(false);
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
  }

  const fieldErrors = submitted ? validate(nameValue, muscleGroupValue) : null;

  return (
    <form noValidate className="exercise-form" onSubmit={(e) => handleSubmit(e)}>

      {error && <div role="alert" className="error-container">{error}</div>}

      <div className="form-group">
        <label htmlFor={`${id}-exercise-name`}>Название</label>
        <div className="input-field">
          <input 
            id={`${id}-exercise-name`}
            name={`${id}-exercise-name`}
            type="text" 
            value={nameValue} 
            placeholder="Название упражнения"
            onChange={(e) => setNameValue(e.target.value)}
            aria-invalid={Boolean(fieldErrors?.name)}
            aria-describedby={fieldErrors?.name ? `${id}-exercise-name-error` : undefined}
          />
        </div>
        {fieldErrors?.name && <div role="alert" id={`${id}-exercise-name-error`} className="error-container">{fieldErrors.name}</div>}
      </div>

      <div className="form-group">
        <label htmlFor={`${id}-muscle-group`}>Группа мышц</label>
        <div className="select-field">
          <select 
            id={`${id}-muscle-group`}
            name={`${id}-muscle-group`}
            value={muscleGroupValue}
            onChange={(e) => setMuscleGroupValue(e.target.value as MuscleGroup['id'])}
            aria-invalid={Boolean(fieldErrors?.muscleGroup)}
            aria-describedby={fieldErrors?.muscleGroup ? `${id}-muscle-group-error` : undefined}
          >
            <option value="">Выберите группу</option>
            {MUSCLE_GROUPS.map((group) => <option key={group.id} value={group.id}>{group.name}</option>)}
          </select>
        </div>
        {fieldErrors?.muscleGroup && <div role="alert" id={`${id}-muscle-group-error`} className="error-container">{fieldErrors.muscleGroup}</div>}
      </div>

      <div className="form-actions">
        <button disabled={loading} className="btn btn--primary">{loading ? 'Сохранение...' : submitLabel}</button>
        {onClose && <button disabled={loading} onClick={onClose} type="button" className="btn btn--secondary">Отменить</button>}
      </div>
      
    </form>
  )
}