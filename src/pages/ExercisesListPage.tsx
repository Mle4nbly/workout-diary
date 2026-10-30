import { ExercisesList } from "../components/exercises/ExercisesList";
import { useExercises } from "../hooks/useExercises"

export const ExercisesListPage = () => {
  const { exercises, loading, error } = useExercises();

  let content;

  if (loading) content = <p>Загрузка...</p>;
  
  else if (error) content = <p role="alert">Ошибка: {error}</p>;
  
  else if (!exercises.length) content = <p>Справочник пуст</p>;
  
  else content = <ExercisesList exercises={exercises}/>;

  return (
    <section className="exercises-section">
      {content}
    </section>
  )
}