import { Link } from 'react-router'
import { ArrowRight, BookOpen, Calendar, ChevronRight, Search, Users } from 'lucide-react'
import { tutors } from '../../api/fakeApi'
import { requests } from '../../api/fakeRequests'
import styles from './StartPage.module.css'

const plural = (n, one, few, many) => {
  if (n === 1) return one
  const d = n % 10
  const t = n % 100
  return d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many
}

const StartPage = () => {
  const subjects = [...new Set(tutors.map((t) => t.major))].sort()
  const freeCount = tutors.filter((t) => t.price === 0).length

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>Mentorio · Korepetycje studenckie</p>
        <h1 className={styles.title}>
          Znajdź korepetytora na uczelni i umów zajęcia przed kolokwium
        </h1>
        <p className={styles.subtitle}>
          Sprawdź wolne terminy i stawki studentów starszych lat, porównaj przedmioty
          i wyślij prośbę o spotkanie bez zbędnych formalności.
        </p>
        <div className={styles.heroActions}>
          <Link to="/korepetytorzy" className={styles.primaryCta}>
            <Search size={20} />
            Przeglądaj korepetytorów
            <ArrowRight size={18} />
          </Link>
          <Link to="/formularz" className={styles.secondaryCta}>
            Umów spotkanie od razu
          </Link>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="start-points-heading">
        <h2 id="start-points-heading" className={styles.sectionTitle}>
          Wybierz, od czego chcesz zacząć
        </h2>
        <div className={styles.cardsGrid}>
          <Link to="/korepetytorzy" className={styles.card}>
            <div className={styles.cardIcon}>
              <BookOpen size={24} />
            </div>
            <h3 className={styles.cardTitle}>Lista wszystkich korepetytorów</h3>
            <p className={styles.cardDesc}>
              Przeglądaj {tutors.length} ofert z {subjects.length} przedmiotów i filtruj po kierunku.
            </p>
            <span className={styles.cardLink}>
              Przejdź do listy <ChevronRight size={18} />
            </span>
          </Link>

          <Link to="/korepetytorzy?darmowe=1" className={styles.card}>
            <div className={styles.cardIcon}>
              <Users size={24} />
            </div>
            <h3 className={styles.cardTitle}>Bezpłatne konsultacje (0 zł/h)</h3>
            <p className={styles.cardDesc}>
              Skorzystaj z otwartych dyżurów kół naukowych ({freeCount} {plural(freeCount, 'oferta', 'oferty', 'ofert')} za 0 zł/h).
            </p>
            <span className={styles.cardLink}>
              Zobacz bezpłatne <ChevronRight size={18} />
            </span>
          </Link>

          <Link to="/formularz" className={styles.card}>
            <div className={styles.cardIcon}>
              <Calendar size={24} />
            </div>
            <h3 className={styles.cardTitle}>Wyślij prośbę o spotkanie</h3>
            <p className={styles.cardDesc}>
              Wybierz korepetytora, godzinę z kalendarza oraz tryb online lub stacjonarny.
            </p>
            <span className={styles.cardLink}>
              Otwórz formularz <ChevronRight size={18} />
            </span>
          </Link>

          <Link to="/zgloszenia" className={styles.card}>
            <div className={styles.cardIcon}>
              <Search size={24} />
            </div>
            <h3 className={styles.cardTitle}>Panel korepetytora</h3>
            <p className={styles.cardDesc}>
              Przeglądaj nadesłane prośby uczniów ({requests.length} {plural(requests.length, 'aktywne zgłoszenie', 'aktywne zgłoszenia', 'aktywnych zgłoszeń')}).
            </p>
            <span className={styles.cardLink}>
              Otwórz zgłoszenia <ChevronRight size={18} />
            </span>
          </Link>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="subjects-heading">
        <h2 id="subjects-heading" className={styles.sectionTitle}>
          Szybki wybór przedmiotu
        </h2>
        <div className={styles.subjectChips}>
          {subjects.map((subject) => {
            const count = tutors.filter((t) => t.major === subject).length
            return (
              <Link
                key={subject}
                to={`/korepetytorzy?przedmiot=${encodeURIComponent(subject)}`}
                className={styles.chip}
              >
                <span>{subject}</span>
                <span className={styles.chipCount}>{count}</span>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default StartPage
