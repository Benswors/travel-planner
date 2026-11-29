import RouteContent from './RouteContent'
import RouteFocus from './RouteFocus'
import { Send } from 'lucide-react'
import { Link, NavLink, Outlet } from 'react-router'

const navigation = [
  { to: '/destinations', label: 'Міста' },
  { to: '/saved', label: 'Збережені' },
  { to: '/trips', label: 'Мої подорожі' },
]

export default function AppLayout() {
  return (
    <div className="app">
      <a
        className="app__skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        Перейти до вмісту
      </a>

      <header className="header">
        <div className="container header__inner">
          <Link className="header__brand" to="/destinations">
            <Send size={30} strokeWidth={1.7} aria-hidden="true" />
            <span>Travel Planner</span>
          </Link>

          <nav className="header__nav" aria-label="Головна навігація">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `header__link${isActive ? ' header__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content" className="app__main" tabIndex={-1}>
        <RouteContent>
          <Outlet />
          <RouteFocus />
        </RouteContent>
      </main>

      <footer className="footer">
        <div className="container">Travel Planner</div>
      </footer>
    </div>
  )
}
