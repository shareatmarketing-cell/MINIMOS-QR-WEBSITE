import { BrowserRouter, Routes, Route, useParams, Navigate } from 'react-router-dom'
import HomePage   from './pages/HomePage'
import FlavorPage from './pages/FlavorPage'
import { FLAVOR_MAP } from './data/flavors'

function FlavorRoute() {
  const { slug } = useParams()
  const flavor   = FLAVOR_MAP[slug]
  if (!flavor) return <Navigate to="/" replace />
  return <FlavorPage flavor={flavor} />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"       element={<HomePage />} />
        <Route path="/:slug"  element={<FlavorRoute />} />
        <Route path="*"       element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
