import { useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import styles from './LoginPage.module.css'
import { handleError } from '../../utils/handleError'
import { login } from '../../api/authApi'

const LoginPage = ({ setLogged, setEmail }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const [inputEmail, setInputEmail] = useState(() => localStorage.getItem('email') || '')
  const [inputPass, setInputPass] = useState('')
  const inputRef = useRef(null)
  const passRef = useRef(null)
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

  const handleLogin = async (e) => {
    e.preventDefault()
    if (sending) return
    setError('')

    const value = inputEmail.trim()
    if (!emailRegEx.test(value)) {
      handleError(inputRef, 'Wpisano niewłaściwy email')
      inputRef.current.focus()
      return
    }
    if (!inputPass) {
      setError('Wpisz hasło')
      passRef.current.focus()
      return
    }

    setSending(true)
    try {
      const userData = await login(value, inputPass)
      localStorage.setItem('logged', userData.role)
      localStorage.setItem('email', userData.email)
      setLogged(userData.role)
      setEmail(userData.email)
      if (userData.role === 'teacher') {
        navigate('/zgloszenia', { replace: true })
        return
      }
      navigate(location.state?.from || '/korepetytorzy', {
        replace: true,
        state: { draft: location.state?.draft },
      })
    } catch (err) {
      setError(err.message)
      passRef.current?.focus()
    } finally {
      setSending(false)
    }
  }

  return (
    <div className={styles.wrapper}>
      <form className={styles.card} onSubmit={handleLogin} noValidate>
        <h1 className={styles.title}>Zaloguj się</h1>
        <p className={styles.subtitle}>
          Podaj e-mail i hasło do swojego konta.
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
            autoComplete="email"
            value={inputEmail}
            required
            onChange={(e) => {
              setInputEmail(e.target.value)
              setError('')
            }}
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="login-password" className={styles.label}>
            Hasło
          </label>
          <input
            ref={passRef}
            type="password"
            name="password"
            id="login-password"
            placeholder="Wpisz hasło"
            className={styles.textInput}
            autoComplete="current-password"
            value={inputPass}
            required
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'login-error' : undefined}
            onChange={(e) => {
              setInputPass(e.target.value)
              setError('')
            }}
          />
        </div>
        {error && (
          <p id="login-error" role="alert" className={styles.error}>
            {error}
          </p>
        )}

        <div className={styles.buttons}>
          <button
            type="submit"
            disabled={sending}
            className={styles.primaryButton}
          >
            {sending && <span className={styles.spinner} aria-hidden="true" />}
            {sending ? 'Logowanie…' : 'Zaloguj się'}
          </button>
        </div>

        <p className={styles.switch}>
          Nie masz konta?{' '}
          <Link to="/rejestracja" state={location.state} className={styles.switchLink}>
            Załóż konto
          </Link>
        </p>

        <Link to="/" className={styles.backLink}>
          Wróć na ekran startowy
        </Link>
      </form>
    </div>
  )
}

export default LoginPage
