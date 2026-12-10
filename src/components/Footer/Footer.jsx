import { Link } from 'react-router'
import styles from './Footer.module.css'

const Footer = ({ auth }) => {
  const { logged, setLogged, email, setEmail } = auth
  return (
    <footer className={styles.footer}>
      <div className={styles.wrapper}>
        <div className={styles.brandBlock}>
          <p className={styles.brandName}>Mentorio</p>
          <p className={styles.tagline}>
            Uczelniana platforma korepetycji studenckich
          </p>
        </div>

        <nav className={styles.links} aria-label="Nawigacja w stopce">
          <Link to="/" className={styles.link}>Start</Link>
          <Link to="/korepetytorzy" className={styles.link}>Korepetytorzy</Link>
          <Link to="/formularz" className={styles.link}>Umów spotkanie</Link>
          {auth.logged === 'teacher' && <Link to="/zgloszenia" className={styles.link}>Panel nauczyciela</Link>}
          {!auth.logged ? <Link to="/logowanie" className={styles.link}>Logowanie</Link> : <Link className={styles.link} to="/logowanie" onClick={() => {
            localStorage.removeItem('logged')
            localStorage.removeItem('email')
            setLogged(null)
            setEmail(null)
            setIsVisible(false)
            navigate('/')
          }}>Wyloguj</Link>}
        </nav>

        <p className={styles.meta}>© 2026 Mentorio · Projekt zespołowy</p>
      </div>
    </footer>
  )
}

export default Footer
