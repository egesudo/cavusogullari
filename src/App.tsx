import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { notFoundPage, pages } from './pages'

export default function App() {
  return (
    <Layout>
      <Routes>
        {pages.map((p) => (
          <Route key={p.path} path={p.path} element={p.element} />
        ))}
        <Route path="*" element={notFoundPage.element} />
      </Routes>
    </Layout>
  )
}
