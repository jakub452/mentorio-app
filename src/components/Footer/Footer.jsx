import { Link } from 'react-router'
import styles from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.wrapper}>
        <div className={styles.brandBlock}>
          <p className={styles.brandName}>Mentorio</p>
          <p className={styles.tagline}>
            Uczelniana platforma korepetycji studenckich — szybkie umawianie zajęć i konsultacji.
          </p>
        </div>

        <nav className={styles.links} aria-label="Nawigacja w stopce">
          <Link to="/" className={styles.link}>Start</Link>
          <Link to="/korepetytorzy" className={styles.link}>Korepetytorzy</Link>
          <Link to="/formularz" className={styles.link}>Umów spotkanie</Link>
          <Link to="/zgloszenia" className={styles.link}>Panel nauczyciela</Link>
          <Link to="/logowanie" className={styles.link}>Logowanie</Link>
        </nav>

        <p className={styles.meta}>© 2026 Mentorio · Projekt zespołowy</p>
      </div>
    </footer>
  )
}

export default Footer
