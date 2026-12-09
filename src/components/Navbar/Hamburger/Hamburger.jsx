import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router'
import { LogIn, LogOut } from 'lucide-react'
import styles from './Hamburger.module.css'

const Hamburger = ({ isVisible, setIsVisible, auth }) => {
  const ref = useRef(null)
  const { logged, setLogged, email, setEmail, theme, setTheme } = auth
  const navigate = useNavigate()

  useEffect(() => {
    if (!isVisible) return

    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsVisible(false)
      }
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setIsVisible(false)
      }
    }

    document.addEventListener('keydown', handleKey)
    document.addEventListener('mousedown', handleClick)

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('mousedown', handleClick)
    }
  }, [isVisible, setIsVisible])

  if (!isVisible) {
    return null
  }

  const cycleTheme = () => {
    const next = theme === 'light' ? 'dark' : theme === 'dark' ? 'auto' : 'light'
    setTheme(next)
  }

  return (
    <div className={styles.hamburger} ref={ref} role="menu">
      <div className={styles.status}>
        {logged ? (
          <>
            <p className={styles.role}>
              Zalogowano jako: <strong>{logged === 'teacher' ? 'Nauczyciel' : 'Uczeń'}</strong>
            </p>
            {email && <p className={styles.email}>{email}</p>}
          </>
        ) : (
          <p className={styles.role}>Tryb gościa (wszystkie widoki otwarte)</p>
        )}
      </div>

      <button type="button" className={styles.secondaryButton} onClick={cycleTheme}>
        Motyw: {theme === 'dark' ? 'ciemny' : theme === 'light' ? 'jasny' : 'systemowy'}
      </button>

      {logged ? (
        <button
          type="button"
          className={styles.secondaryButton}
          onClick={() => {
            localStorage.removeItem('logged')
            localStorage.removeItem('email')
            setLogged(null)
            setEmail(null)
            setIsVisible(false)
            navigate('/')
          }}
        >
          <LogOut size={16} /> Wyloguj
        </button>
      ) : (
        <Link
          to="/logowanie"
          className={styles.primaryLink}
          onClick={() => setIsVisible(false)}
        >
          <LogIn size={16} /> Zaloguj / zmień rolę
        </Link>
      )}
    </div>
  )
}

export default Hamburger
