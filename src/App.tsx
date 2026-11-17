import { Routes, Route, Navigate } from 'react-router'
import './App.css'
import { WorkoutPage } from './pages/WorkoutPage'
import { WorkoutsListPage } from './pages/WorkoutsListPage'
import { WorkoutCreatePage } from './pages/WorkoutCreatePage'
import { ExercisesListPage } from './pages/ExercisesListPage'
import { ExercisePage } from './pages/ExercisePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { Layout } from './components/Layout'
import { WorkoutExercisePage } from './pages/WorkoutExercisePage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate replace to='/workouts'/>}/>

        <Route path='/workouts' element={<WorkoutsListPage />}/>
        <Route path='/workouts/:id' element={<WorkoutPage />}/>
        <Route path='/workouts/:id/exercises/:workoutExerciseId' element={<WorkoutExercisePage />}/>
        <Route path='/workouts/new' element={<WorkoutCreatePage />}/>

        <Route path='/exercises' element={<ExercisesListPage />}/>
        <Route path='/exercises/:id' element={<ExercisePage />}/>

        <Route path='*' element={<NotFoundPage/>}/>
      </Route>
    </Routes>
  )
}

export default App
