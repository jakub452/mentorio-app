import { Navigate, Route, Routes } from 'react-router'
import Main from './pages/Main'
import Navbar from './components/Navbar/Navbar'
import { useState } from 'react'
import LoginPage from './pages/LoginPage/LoginPage'

function App() {
  const [logged, setLogged] = useState(() => localStorage.getItem('logged'))

  const pages = {
    home: <Main logged={logged} />
  }

  return (
    <div>
      {
        logged && (
          <Navbar pages={pages} logged={logged} setLogged={setLogged} />

        )
      }
      <Routes>
        <Route path='/login' element={logged ? <Navigate to='/home' replace /> : <LoginPage setLogged={setLogged} />} />
        <Route path="/" element={<Navigate to={'/home'} replace />} />
        {
          Object.entries(pages).map(([name, element]) => (
            <Route key={name} path={`/${name}`} element={logged ? element : <Navigate to={"/login"} replace />} />
          ))
        }
        <Route path='*' element={<Navigate to={logged ? "/home" : "/login"} replace />} />
      </Routes>
    </div>
  )
}

export default App
