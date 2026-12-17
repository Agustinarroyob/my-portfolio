import { NavLink, Navigate, Route, Routes } from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import Resume from './pages/Resume'
import Work from './pages/Work'

const pages = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Work', to: '/work' },
  { label: 'Resume', to: '/resume' },
]

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink className="site-brand" to="/">
          Agustin Arroyo Bustamante
        </NavLink>
        <nav className="site-nav" aria-label="Main navigation">
          {pages.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `nav-link${isActive ? ' nav-link-active' : ''}`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/work" element={<Work />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

    </div>
  )
}

export default App
