import { Link } from "react-router";
import { getMuscleGroupName } from "../../domain/muscleGroups";
import type { Exercise } from "../../domain/types";

export const ExerciseItem = ({ exercise }: { exercise: Exercise }) => {
  const { id, name, muscleGroupId } = exercise;

  return (
    <li>
      <Link to={`/exercises/${id}`}>{name} ({getMuscleGroupName(muscleGroupId)})</Link>
    </li>
  )
}