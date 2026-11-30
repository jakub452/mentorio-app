import { Navigate, Route, Routes } from 'react-router'
import Main from './pages/Main'
import Navbar from './components/Navbar/Navbar'
import { useState } from 'react'

function App() {
  const [logged, setLogged] = useState('teacher')
  
  const pages = {
    home: <Main logged={logged}/>
  }

  return (
    <div>
      <Navbar pages={pages} logged={logged} setLogged={setLogged}/>
      <Routes>
        <Route path="/" element={<Navigate to={'/home'} replace/>} />
        {
          Object.entries(pages).map(([name, element]) => (
            <Route key={name} path={`/${name}`} element={element}/>
          ))
        }
      <Route path='*' element={<Navigate to={'/home'} replace />} />
      </Routes>

    </div>
  )
}

export default App
