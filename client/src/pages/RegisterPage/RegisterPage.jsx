import { Link, useLocation, useNavigate } from 'react-router'
import styles from './RegisterPage.module.css'
import { useRef, useState } from 'react'
import { register } from '../../api/authApi'
import { handleError } from '../../utils/handleError'


const RegisterPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const emailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  const emailRef = useRef()
  const passRef = useRef()

  const handleRegister = async (e) => {
    e.preventDefault()
    if (sending) return
    setError('')
    if (!password || !email || !name) {
      handleError(passRef, "Wpisano niewłaściwe dane")
      passRef.current.focus()
      return
    }

    if (!emailRegEx.test(email.trim())) {
      handleError(emailRef, "Wpisano niewłaściwy email")
      emailRef.current.focus()
      return
    }
    if(password.length < 8 || password.length > 128){
      handleError(passRef, "Wpisano niewłaściwe hasło")
      passRef.current.focus()
      return
    }

    setSending(true)
    try {
      await register(email, name, password, role)
      navigate('/logowanie', { replace: true, state: location.state })
      return
    } catch (err) {
      setError(err.message)
    } finally {
      setSending(false)
    }
  }
  return (
    <div className={styles.wrapper}>
      <form className={styles.card} onSubmit={handleRegister} onChange={() => setError('')} noValidate>
        <h1 className={styles.title}>Załóż konto</h1>
        <p className={styles.subtitle}>Wybierz, kim jesteś, i podaj swoje dane.</p>

        <fieldset className={styles.roles}>
          <legend className={styles.label}>Zakładam konto jako</legend>
          <label className={styles.role}>
            <input type="radio" name="role" value="user" defaultChecked onChange={(e) => setRole(e.target.value)} />
            Uczeń
          </label>
          <label className={styles.role}>
            <input type="radio" name="role" value="teacher" onChange={(e) => setRole(e.target.value)} />
            Korepetytor
          </label>
        </fieldset>

        <div className={styles.field}>
          <label htmlFor="register-name" className={styles.label}>
            Imię i nazwisko
          </label>
          <input
            type="text"
            name="name"
            id="register-name"
            placeholder="np. Anna Nowak"
            className={styles.textInput}
            autoComplete="name"
            required
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="register-email" className={styles.label}>
            Adres e-mail
          </label>
          <input
            type="email"
            name="email"
            id="register-email"
            placeholder="np. anna.nowak@student.edu.pl"
            className={styles.textInput}
            autoComplete="email"
            required
            ref={emailRef}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="register-password" className={styles.label}>
            Hasło
          </label>
          <input
            type="password"
            name="password"
            id="register-password"
            placeholder="Wpisz hasło"
            className={styles.textInput}
            autoComplete="new-password"
            aria-describedby="register-password-hint"
            required
            ref={passRef}
            onChange={(e) => setPassword(e.target.value)}
          />
          <p id="register-password-hint" className={styles.hint}>
            Od 8 do 128 znaków
          </p>
        </div>

        {error && (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        )}

        <div className={styles.buttons}>
          <button type="submit" disabled={sending} className={styles.primaryButton}>
            {sending && <span className={styles.spinner} aria-hidden="true" />}
            {sending ? 'Zakładanie konta…' : 'Załóż konto'}
          </button>
        </div>

        <p className={styles.switch}>
          Masz już konto?{' '}
          <Link to="/logowanie" state={location.state} className={styles.switchLink}>
            Zaloguj się
          </Link>
        </p>
      </form>
    </div>
  )
}

export default RegisterPage
