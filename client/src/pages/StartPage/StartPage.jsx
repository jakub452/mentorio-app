import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { List, Search } from 'lucide-react'
import heroImg from '../../assets/hero-students.jpg'
import styles from './StartPage.module.css'

const StartPage = () => {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/korepetytorzy?szukaj=${encodeURIComponent(q)}` : '/korepetytorzy')
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroText}>
          <h1 id="hero-title" className={styles.title}>
            Znajdź korepetytora przed kolokwium
          </h1>
          <p className={styles.subtitle}>
            Sprawdź wolne terminy studentów starszych lat i umów zajęcia w kilka minut.
          </p>

          <form role="search" className={styles.searchForm} onSubmit={handleSearch}>
            <label htmlFor="hero-search" className={styles.searchLabel}>
              Czego potrzebujesz?
            </label>
            <div className={styles.search}>
              <Search size={20} aria-hidden="true" className={styles.searchIcon} />
              <input
                type="search"
                id="hero-search"
                name="szukaj"
                className={styles.searchInput}
                placeholder="Przedmiot lub temat, np. analiza matematyczna"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit" className={styles.searchButton}>
                Szukaj
              </button>
            </div>
          </form>

          <Link to="/korepetytorzy" className={styles.listLink}>
            <List size={18} aria-hidden="true" />
            Pełna lista korepetytorów
          </Link>
        </div>

        <div className={styles.heroImage} style={{ '--hero-img': `url(${heroImg})` }}>
          <img
            src={heroImg}
            alt="Dwie osoby uczą się razem: jedna notuje ołówkiem w zeszycie, druga pracuje na laptopie"
          />
        </div>
      </section>

      <section className={styles.how} aria-labelledby="how-heading">
        <h2 id="how-heading" className={styles.howTitle}>
          Jak umówić zajęcia
        </h2>
        <ol className={styles.steps}>
          <li className={styles.step}>
            <span className={styles.stepNumber} aria-hidden="true">1</span>
            <h3 className={styles.stepTitle}>Znajdź korepetytora</h3>
            <p className={styles.stepText}>
              Wpisz przedmiot albo przejrzyj pełną listę i porównaj stawki.
            </p>
          </li>
          <li className={styles.step}>
            <span className={styles.stepNumber} aria-hidden="true">2</span>
            <h3 className={styles.stepTitle}>Wybierz wolny termin</h3>
            <p className={styles.stepText}>
              W kalendarzu korepetytora wolne godziny są podświetlone.
            </p>
          </li>
          <li className={styles.step}>
            <span className={styles.stepNumber} aria-hidden="true">3</span>
            <h3 className={styles.stepTitle}>Wyślij prośbę</h3>
            <p className={styles.stepText}>
              Korepetytor potwierdza spotkanie, a odpowiedź od razu widzisz u siebie.
            </p>
          </li>
        </ol>
      </section>
    </div>
  )
}

export default StartPage
