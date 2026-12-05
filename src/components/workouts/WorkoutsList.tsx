import type { Workout } from "../../domain/types";
import { WorkoutItem } from "./WorkoutItem";

export const WorkoutsList = ({ workouts, onDelete }: { 
  workouts: Workout[],
  onDelete: (workoutId: Workout['id']) => Promise<unknown>
}) => {
  return (
    <div className="workouts-list">
      <ul>
        { 
          [...workouts]
            .sort((a, b) => Date.parse(b.startedAt) - Date.parse(a.startedAt))
            .map((workout) => 
              <WorkoutItem key={workout.id} workout={workout} onDelete={onDelete}/>
            ) 
        }
      </ul>
    </div>
  )
}