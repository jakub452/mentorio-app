import { Link } from 'react-router'
import styles from './RegisterPage.module.css'

const RegisterPage = () => {
  return (
    <div className={styles.wrapper}>
      <form className={styles.card} onSubmit={(e) => e.preventDefault()} noValidate>
        <h1 className={styles.title}>Załóż konto</h1>
        <p className={styles.subtitle}>Wybierz, kim jesteś, i podaj swoje dane.</p>

        <fieldset className={styles.roles}>
          <legend className={styles.label}>Zakładam konto jako</legend>
          <label className={styles.role}>
            <input type="radio" name="role" value="user" defaultChecked />
            Uczeń
          </label>
          <label className={styles.role}>
            <input type="radio" name="role" value="teacher" />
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
          />
          <p id="register-password-hint" className={styles.hint}>
            Od 8 do 128 znaków
          </p>
        </div>

        <div className={styles.buttons}>
          <button type="submit" className={styles.primaryButton}>
            Załóż konto
          </button>
        </div>

        <p className={styles.switch}>
          Masz już konto?{' '}
          <Link to="/logowanie" className={styles.switchLink}>
            Zaloguj się
          </Link>
        </p>
      </form>
    </div>
  )
}

export default RegisterPage
