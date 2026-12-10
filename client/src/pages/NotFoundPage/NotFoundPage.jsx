import { Link } from 'react-router'
import styles from './NotFoundPage.module.css'

const NotFoundPage = () => {
  return (
    <div className={styles.box}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Nie znaleziono strony</h1>
      <p className={styles.desc}>
        Adres, który wpisałeś, nie istnieje w aplikacji Mentorio.
      </p>
      <div className={styles.actions}>
        <Link to="/" className={styles.primaryButton}>
          Wróć na ekran startowy
        </Link>
        <Link to="/korepetytorzy" className={styles.secondaryButton}>
          Przeglądaj korepetytorów
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
