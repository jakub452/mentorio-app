import { Navigate, Route, Routes } from 'react-router'
import Main from './pages/Main'
import Navbar from './components/Navbar/Navbar'
import { useState } from 'react'
import LoginPage from './pages/LoginPage/LoginPage'
import styles from './App.module.css'
import UserPage from './pages/UserPage/UserPage'
import TeacherPage from './pages/TeacherPage/TeacherPage'

function App() {
  const [logged, setLogged] = useState(() => localStorage.getItem('logged'))
  const [email, setEmail] = useState(() => localStorage.getItem('email'))

  return (
    <div>
      <Navbar auth={{ logged, setLogged, email, setEmail }} />
      <div className={styles.hero}>
        <Routes>
          <Route path='/login' element={<LoginPage setLogged={setLogged} setEmail={setEmail} />} />
          <Route path='/home' element={<Main logged={logged}/>} >
            <Route path='user' element={<UserPage />} />
            <Route path='teacher' element={<TeacherPage />} />
          </Route>



          <Route path="/" element={<Navigate to={'/home'} />} />
        </Routes>
      </div>



    </div>
  )
}

export default App
