import { useExercises } from "../../hooks/useExercises";
import { ExerciseForm } from "./ExerciseForm";
import { ExercisesList } from "./ExercisesList";

export const ExerciseView = () => {
  const { exercises, loading, error, addExercise, reload, removeExercise, editExercise } = useExercises();
  
  let content;

  if (loading) content = <p>Загрузка...</p>;
  
  else if (error) content = <div className="error-container">
    <p role="alert">Ошибка: {error}</p>
    <button className="btn btn--primary" onClick={reload}>Повторить</button>
  </div>;
  
  else if (!exercises.length) content = <p>Справочник пуст</p>;
    
  else content = <ExercisesList exercises={exercises} onDelete={removeExercise} onEdit={editExercise}/>;
  
  return (
    <div className="exercise-view">
      <h1>Список упражнений</h1>
      <div className="exercise-view__content">
        <ExerciseForm submitLabel="Создать" onSubmit={addExercise}/>
        {content}
      </div>
    </div>
  )
}