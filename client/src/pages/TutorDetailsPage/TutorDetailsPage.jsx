import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { ArrowLeft, Mail } from 'lucide-react'
import TutorAvatar from '../../components/TutorAvatar/TutorAvatar'
import Calendar from '../../components/Calendar/Calendar'
import { formatDayLabel, formatTimeValue } from '../../components/Calendar/format'
import styles from './TutorDetailsPage.module.css'
import { getTutorById } from '../../api/tutorsApi'
import { useEffect } from 'react'

const TutorDetailsPage = () => {
  const { id } = useParams()
  const [tutor, setTutor] = useState(null)
  const navigate = useNavigate()
  const [selectedDate, setSelectedDate] = useState(null)
  
  useEffect(() => {
    getTutorById(id)
      .then(tutor => setTutor(tutor))
  }, [id])

  if (!tutor) {
    return (
      <div className={styles.notFound}>
        <h1 className={styles.notFoundTitle}>Nie znaleziono korepetytora</h1>
        <p className={styles.notFoundDesc}>
          Oferta o identyfikatorze <strong>#{id}</strong> nie istnieje w bazie danych.
        </p>
        <div className={styles.actions}>
          <Link to="/korepetytorzy" className={styles.primaryButton}>
            Wróć do listy korepetytorów
          </Link>
          <Link to="/" className={styles.secondaryButton}>
            Ekran startowy
          </Link>
        </div>
      </div>
    )
  }

  const isFree = tutor.price === 0
  const formUrl = selectedDate
    ? `/formularz/${tutor.id}?day=${selectedDate.day}&time=${selectedDate.time}`
    : `/formularz/${tutor.id}`

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumbs} aria-label="Ścieżka powrotu">
        <Link to="/" className={styles.crumbLink}>Start</Link>
        <span aria-hidden="true">/</span>
        <Link to="/korepetytorzy" className={styles.crumbLink}>Korepetytorzy</Link>
        <span aria-hidden="true">/</span>
        <span className={styles.crumbCurrent}>{tutor.name}</span>
      </nav>

      <article className={styles.card}>
        <header className={styles.top}>
          <div className={styles.identity}>
            <TutorAvatar imageUrl={tutor.image} name={tutor.name} size="lg" />
            <div className={styles.identityText}>
              <div className={styles.badges}>
                <span className={styles.badge}>{tutor.major} · {tutor.year} rok</span>
                <span className={styles.idBadge}>ID #{tutor.id}</span>
                {!tutor.imageUrl && (
                  <span className={styles.noPhotoBadge}>Profil bez zdjęcia</span>
                )}
              </div>
              <h1 className={styles.name}>{tutor?.name}</h1>
              <p className={styles.offerTitle}>{tutor.title}</p>
            </div>
          </div>

          <div className={styles.priceBox}>
            <p className={styles.priceLabel}>Stawka za zajęcia</p>
            <p className={styles.priceValue}>{`${tutor.price} zł/h`}</p>
            {isFree && <span className={styles.freeBadge}>Bezpłatne konsultacje</span>}
          </div>
        </header>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>O zajęciach</h2>
          <p className={styles.description}>{tutor.description}</p>
        </section>

        <section className={styles.section}>
          <div className={styles.calendarHeader}>
            <h2 className={styles.sectionTitle}>Dostępne terminy</h2>
            <p className={styles.slotHint}>
              {selectedDate
                ? `Wybrany termin: ${formatDayLabel(selectedDate.day)}, godz. ${formatTimeValue(selectedDate.time)}`
                : 'Kliknij dostępny slot, aby przekazać go od razu do formularza.'}
            </p>
          </div>
          <Calendar
            key={tutor.id}
            id={tutor.id}
            selectedDate={selectedDate}
            setSelectedDate={setSelectedDate}
          />
        </section>

        <footer className={styles.actions}>
          <Link to={formUrl} className={styles.primaryButton}>
            <Mail size={20} />
            Poproś o spotkanie
          </Link>
          <button
            type="button"
            className={styles.secondaryButton}
            onClick={() => navigate('/korepetytorzy')}
          >
            <ArrowLeft size={18} />
            Wróć do listy
          </button>
        </footer>
      </article>
    </div>
  )
}

export default TutorDetailsPage
