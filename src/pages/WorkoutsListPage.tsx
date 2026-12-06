import { Link } from "react-router";
import { WorkoutsView } from "../components/workouts/WorkoutsView";

export const WorkoutsListPage = () => {
  return (
    <section className="workouts-list-page">
      <h1>Список тренировок</h1>
      <div className="workouts-list-page__content">
        <WorkoutsView/>
        <Link className="btn btn--primary" to="/workouts/new">Создать тренировку</Link>
      </div>
    </section>
  )
}