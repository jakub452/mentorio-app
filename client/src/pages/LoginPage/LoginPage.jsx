import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import styles from './LoginPage.module.css'
import {handleError} from '../../utils/handleError'

const LoginPage = ({ setLogged, setEmail }) => {
  const navigate = useNavigate()
  const [inputEmail, setInputEmail] = useState(() => localStorage.getItem('email') || '')
  const inputRef = useRef(null)
  const [error, setError] = useState('')
  const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

  const handleLogin = (role) => {
    const value = inputEmail.trim()
    if(emailRegEx.test(value) === false){
      setError();
      handleError(inputRef, 'Wpisano niewłaściwy email')
      return
    }
    setError('')
    localStorage.setItem('logged', role)
    localStorage.setItem('email', value)
    setLogged(role)
    setEmail(value)
    navigate(role === 'teacher' ? '/zgloszenia' : '/korepetytorzy')
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>Zaloguj się lub wybierz rolę</h1>
        <p className={styles.subtitle}>
          Podaj adres e-mail, aby automatycznie uzupełniać go w formularzu spotkania, i wybierz tryb pracy.
        </p>

        <div className={styles.field}>
          <label htmlFor="login-email" className={styles.label}>
            Adres e-mail
          </label>
          <input
            ref={inputRef}
            type="email"
            name="email"
            id="login-email"
            placeholder="np. anna.nowak@student.edu.pl"
            className={styles.textInput}
            autoComplete="off"
            value={inputEmail}
            required
            onChange={(e) => setInputEmail(e.target.value)}
          />
        </div>

        <div className={styles.buttons}>
          <button
            type="button"
            onClick={() => handleLogin('user')}
            className={styles.primaryButton}
          >
            Kontynuuj jako Uczeń
          </button>
          <button
            type="button"
            onClick={() => handleLogin('teacher')}
            className={styles.secondaryButton}
          >
            Kontynuuj jako Nauczyciel
          </button>
        </div>

        <Link to="/" className={styles.backLink}>
          Wróć na ekran startowy
        </Link>
      </div>
    </div>
  )
}

export default LoginPage
