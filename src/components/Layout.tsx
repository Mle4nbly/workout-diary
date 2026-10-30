import { NavLink, Outlet } from "react-router"

export const Layout = () => {
  return (
    <>
      <header>
        <nav className="nav-menu">
          <ul className="nav-list">
            <li className="nav-item">
              <NavLink to='/workouts'>
                Тренировки
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to='/exercises'>
                Упражнения
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}