import { Navigate, Route, Routes } from 'react-router'
import Main from './pages/Main'
import Navbar from './components/Navbar/Navbar'
import { useState } from 'react'
import LoginPage from './pages/LoginPage/LoginPage'

function App() {
  const [logged, setLogged] = useState(() => localStorage.getItem('logged'))
  const [email, setEmail] = useState(() => localStorage.getItem('email'))
  

  return (
    <div>
      {
        logged && (
          <Navbar auth={{logged, setLogged, email, setEmail}}/>

        )
      }
      <Routes>
        <Route path='/login' element={logged ? <Navigate to='/home' replace /> : <LoginPage setLogged={setLogged} setEmail={setEmail}/>} />
        <Route path="/" element={<Navigate to={'/home'} replace />} />
        
        <Route path={`/home`} element={logged ? <Main logged={logged}/> : <Navigate to={"/login"} replace />} />

        <Route path='*' element={<Navigate to={logged ? "/home" : "/login"} replace />} />
      </Routes>
    </div>
  )
}

export default App
