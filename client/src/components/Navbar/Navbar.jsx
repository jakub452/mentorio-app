import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { User } from 'lucide-react'
import logoDark from '../../assets/logo/mentorio-logo-ciemne-tlo.svg'
import logoLight from '../../assets/logo/mentorio-logo.svg'
import Hamburger from './Hamburger/Hamburger'
import { barHandlers, useSlidingBar } from '../../utils/useSlidingBar'
import bar from '../../utils/slidingBar.module.css'
import styles from './Navbar.module.css'
import ChangeTheme from './ChangeTheme'

const Navbar = ({ auth }) => {
  const [isVisible, setIsVisible] = useState(false)
  const { pathname } = useLocation()
  const navRef = useSlidingBar(`${pathname}:${auth.logged}`)

  const navLinkClass = ({ isActive }) =>
    isActive ? `${styles.navLink} ${styles.navLinkActive}` : styles.navLink

  return (
    <header className={styles.navbar}>
      <div className={styles.wrapper}>
        <Link to="/" className={styles.brand} aria-label="Mentorio — wróć na ekran startowy">
          <img src={logoDark} alt="Mentorio" className={`${styles.logo} ${styles.logoDark}`} />
          <img src={logoLight} alt="Mentorio" className={`${styles.logo} ${styles.logoLight}`} />
        </Link>

        <nav
          ref={navRef}
          className={`${styles.nav} ${bar.barBottom}`}
          aria-label="Nawigacja główna"
          {...barHandlers}
        >
          <NavLink to="/" end className={navLinkClass}>
            Start
          </NavLink>
          <NavLink to="/korepetytorzy" className={navLinkClass}>
            Korepetytorzy
          </NavLink>
          {
            (auth.logged === 'teacher' ? (<NavLink to="/zgloszenia" className={navLinkClass}>
              Panel nauczyciela
            </NavLink>) : '')
          }
        </nav>
        <div className={styles.right}>
          <ChangeTheme auth={auth} />
          <div className={styles.user}>
            <button
              type="button"
              className={styles.secondaryButton}
              aria-label="Menu konta"
              aria-expanded={isVisible}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={() => setIsVisible((prev) => !prev)}
            >
              <User size={24} />
              <span className={styles.userLabel}>
                {auth?.logged ? (auth.logged === 'teacher' ? 'Nauczyciel' : 'Uczeń') : 'Konto'}
              </span>
            </button>
            <Hamburger isVisible={isVisible} setIsVisible={setIsVisible} auth={auth} />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
