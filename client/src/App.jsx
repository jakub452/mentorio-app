import { useEffect, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router'
import Layout from './components/Layout/Layout'
import StartPage from './pages/StartPage/StartPage'
import UserPage from './pages/UserPage/UserPage'
import TutorDetailsPage from './pages/TutorDetailsPage/TutorDetailsPage'
import RequestFormPage from './pages/RequestFormPage/RequestFormPage'
import TeacherPage from './pages/TeacherPage/TeacherPage'
import LoginPage from './pages/LoginPage/LoginPage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'
import { getTutors } from './api/tutorsApi'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  const [logged, setLogged] = useState(() => localStorage.getItem('logged'))
  const [email, setEmail] = useState(() => localStorage.getItem('email'))
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') ? localStorage.getItem('theme') : 'dark')

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'light' || theme === 'dark') {
      root.setAttribute('data-theme', theme)
    } else {
      root.removeAttribute('data-theme')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  const auth = { logged, setLogged, email, setEmail, theme, setTheme }

  const [data, setData] = useState()
  useEffect(() => {
    getTutors()
      .then(setData)
      .catch(err => console.log(err))
      .finally(() => console.log(data))
  }, [])

  return (
    <Layout auth={auth}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/korepetytorzy" element={<UserPage />} />
        <Route path="/korepetytorzy/:id" element={<TutorDetailsPage />} />
        <Route path="/formularz" element={<RequestFormPage auth={auth} />} />
        <Route path="/formularz/:id" element={<RequestFormPage auth={auth} />} />
        <Route path="/zgloszenia" element={<TeacherPage />} />
        <Route path="/zgloszenia/:id" element={<TeacherPage />} />
        <Route path="/logowanie" element={<LoginPage setLogged={setLogged} setEmail={setEmail} />} />

        <Route path="/home" element={<Navigate to="/korepetytorzy" replace />} />
        <Route path="/login" element={<Navigate to="/logowanie" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  )
}

export default App
