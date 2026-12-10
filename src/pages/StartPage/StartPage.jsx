import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { BookOpen, Calendar, ChevronRight, Search, Users } from 'lucide-react'
import { tutors } from '../../api/fakeApi'
import heroImg from '../../assets/hero-students.jpg'
import styles from './StartPage.module.css'
import { plural } from '../../utils/plural'


const subjects = [...new Set(tutors.map((t) => t.major))]
  .sort((a, b) => a.localeCompare(b, 'pl'))
  .map((name) => ({ name, count: tutors.filter((t) => t.major === name).length }))

const freeCount = tutors.filter((t) => t.price === 0).length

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
            Znajdź korepetytora i umów zajęcia przed kolokwium
          </h1>
          <p className={styles.subtitle}>
            Studenci starszych lat pomogą Ci z matematyką, programowaniem, fizyką i chemią.
            Sprawdź wolne terminy i stawki, a potem wyślij prośbę o spotkanie.
          </p>

          <form role="search" className={styles.search} onSubmit={handleSearch}>
            <label htmlFor="hero-search" className={styles.searchLabel}>
              Czego potrzebujesz?
            </label>
            <div className={styles.searchRow}>
              <input
                type="search"
                id="hero-search"
                name="szukaj"
                className={styles.searchInput}
                placeholder="np. całki, Java, kinetyka reakcji"
                autoComplete="off"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button type="submit" className={styles.searchButton}>
                <Search size={20} aria-hidden="true" />
                Szukaj korepetytora
              </button>
            </div>
          </form>

          <nav className={styles.quick} aria-label="Szybki wybór przedmiotu">
            <span className={styles.quickLabel}>Popularne:</span>
            {subjects.map(({ name, count }) => (
              <Link
                key={name}
                to={`/korepetytorzy?przedmiot=${encodeURIComponent(name)}`}
                className={styles.quickLink}
              >
                {name} ({count})
              </Link>
            ))}
          </nav>
        </div>

        <div className={styles.heroImage} style={{ '--hero-img': `url(${heroImg})` }}>
          <img
            src={heroImg}
            alt="Dwie osoby uczą się razem: jedna notuje ołówkiem w zeszycie, druga pracuje na laptopie"
          />
        </div>
      </section>

      <section className={styles.section} aria-labelledby="start-points-heading">
        <h2 id="start-points-heading" className={styles.sectionTitle}>
          Wybierz, od czego chcesz zacząć
        </h2>
        <div className={styles.cardsGrid}>
          <Link to="/korepetytorzy" className={styles.card}>
            <span className={styles.cardIcon}><BookOpen size={24} aria-hidden="true" /></span>
            <h3 className={styles.cardTitle}>Lista wszystkich korepetytorów</h3>
            <p className={styles.cardDesc}>
              Przeglądaj {tutors.length} ofert z {subjects.length} przedmiotów i filtruj po kierunku.
            </p>
            <span className={styles.cardLink}>
              Przejdź do listy <ChevronRight size={18} aria-hidden="true" />
            </span>
          </Link>

          <Link to="/korepetytorzy?darmowe=true" className={styles.card}>
            <span className={styles.cardIcon}><Users size={24} aria-hidden="true" /></span>
            <h3 className={styles.cardTitle}>Bezpłatne konsultacje (0 zł/h)</h3>
            <p className={styles.cardDesc}>
              Skorzystaj z otwartych dyżurów kół naukowych ({freeCount}{' '}
              {plural(freeCount, 'oferta', 'oferty', 'ofert')} za 0 zł/h).
            </p>
            <span className={styles.cardLink}>
              Zobacz bezpłatne <ChevronRight size={18} aria-hidden="true" />
            </span>
          </Link>

          <Link to="/formularz" className={styles.card}>
            <span className={styles.cardIcon}><Calendar size={24} aria-hidden="true" /></span>
            <h3 className={styles.cardTitle}>Wyślij prośbę o spotkanie</h3>
            <p className={styles.cardDesc}>
              Wybierz korepetytora, godzinę z kalendarza oraz tryb online lub stacjonarny.
            </p>
            <span className={styles.cardLink}>
              Otwórz formularz <ChevronRight size={18} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default StartPage