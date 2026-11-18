import type { WorkoutSet } from "../../domain/types";

export const WorkoutSetsList = ({sets}: { sets: WorkoutSet[] }) => {
  if (!sets.length) return <p>Подходов не добавлено</p>;

  return (
    <div className="workout-sets-list">
      <ol>
        {sets.map((set) => <li key={set.id}>{set.weight ? set.weight : 0} кг X {set.reps}{set.rpe ? ` | RPE: ${set.rpe}` : ''}</li>)}
      </ol>
    </div>
  )
}