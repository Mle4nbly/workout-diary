import { ExerciseForm } from "../components/exercises/ExerciseForm";
import { ExercisesList } from "../components/exercises/ExercisesList";
import { useExercises } from "../hooks/useExercises"

export const ExercisesListPage = () => {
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
    <section className="exercises-list-page">
      <h1>Список упражнений</h1>
      <ExerciseForm submitLabel="Создать" onSubmit={addExercise}/>
      {content}
    </section>
  )
}