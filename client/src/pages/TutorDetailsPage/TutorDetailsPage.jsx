import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { ArrowLeft, Mail } from 'lucide-react'
import TutorAvatar from '../../components/TutorAvatar/TutorAvatar'
import Calendar from '../../components/Calendar/Calendar'
import { formatDayLabel, formatTimeValue } from '../../components/Calendar/format'
import TutorRequest from './TutorRequest/TutorRequest'
import styles from './TutorDetailsPage.module.css'
import { getTutorById } from '../../api/tutorsApi'

const TutorDetailsPage = ({ id, auth }) => {
  const navigate = useNavigate()
  const { pathname, search, state } = useLocation()
  const draft = state?.draft
  const [tutor, setTutor] = useState()
  const [selection, setSelection] = useState(() =>
    draft ? { tutorId: String(id), date: draft.selectedDate } : null
  )
  const [requestTutorId, setRequestTutorId] = useState(() =>
    draft && auth.logged ? String(id) : null
  )
  const listUrl = `/korepetytorzy${search}`

  useEffect(() => {
    let ignore = false
    getTutorById(id)
      .then((data) => {
        if (ignore) return
        setTutor(data)
      })
      .catch((err) => {
        console.error(err)
        if (!ignore) setTutor(null)
      })
    return () => {
      ignore = true
    }
  }, [id])

  if (tutor === undefined) return <p role="status">Ładowanie...</p>

  if (!tutor) {
    return (
      <div className={styles.notFound}>
        <h2 className={styles.notFoundTitle}>Nie znaleziono korepetytora</h2>
        <p className={styles.notFoundDesc}>
          Oferta o identyfikatorze <strong>#{id}</strong> nie istnieje albo serwer nie odpowiada.
        </p>
        <div className={styles.actions}>
          <Link to={listUrl} className={styles.primaryButton}>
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
  const tutorId = String(tutor.id)
  const selectedDate = selection?.tutorId === tutorId ? selection.date : null
  const setSelectedDate = (date) => setSelection({ tutorId, date })

  const openRequest = () => {
    if (!auth.logged) {
      navigate('/logowanie', {
        state: { from: `/korepetytorzy/${tutorId}${search}`, draft: { selectedDate } },
      })
      return
    }
    setRequestTutorId(tutorId)
  }

  const closeRequest = (submitted) => {
    setRequestTutorId(null)
    if (submitted) setSelection(null)
    if (draft) navigate(`${pathname}${search}`, { replace: true, state: null })
  }

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumbs} aria-label="Ścieżka powrotu">
        <Link to="/" className={styles.crumbLink}>Start</Link>
        <span aria-hidden="true">/</span>
        <Link to={listUrl} className={styles.crumbLink}>Korepetytorzy</Link>
        <span aria-hidden="true">/</span>
        <span className={styles.crumbCurrent}>{tutor.name}</span>
      </nav>

      <article className={styles.card}>
        <div key={tutor.id} className={styles.scroll}>
          <header className={styles.top}>
            <div className={styles.identity}>
              <TutorAvatar imageUrl={tutor.imageUrl} name={tutor.name} size="lg" />
              <div className={styles.identityText}>
                <div className={styles.badges}>
                  <span className={styles.badge}>{tutor.major} · {tutor.year} rok</span>
                  <span className={styles.idBadge}>ID #{tutor.id}</span>
                  {!tutor.imageUrl && (
                    <span className={styles.noPhotoBadge}>Profil bez zdjęcia</span>
                  )}
                </div>
                <h2 className={styles.name}>{tutor.name}</h2>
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
            <h3 className={styles.sectionTitle}>O zajęciach</h3>
            <p className={styles.description}>{tutor.description}</p>
          </section>

          <section className={styles.section}>
            <div className={styles.calendarHeader}>
              <h3 className={styles.sectionTitle}>Dostępne terminy</h3>
              <p className={styles.slotHint}>
                Kliknij dostępny slot, aby przekazać go od razu do formularza.
              </p>
            </div>
            <Calendar
              id={tutor.id}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
            />
          </section>
        </div>

        <footer className={styles.actions}>
          <p className={styles.selectedSlot} aria-live="polite">
            {selectedDate ? (
              <>
                Wybrany termin:{' '}
                <strong>
                  {formatDayLabel(selectedDate.day)}, godz. {formatTimeValue(selectedDate.time)}
                </strong>
              </>
            ) : (
              'Nie wybrano terminu'
            )}
          </p>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={openRequest}
          >
            <Mail size={20} />
            Poproś o spotkanie
          </button>
          <Link to={listUrl} className={`${styles.secondaryButton} ${styles.backLink}`}>
            <ArrowLeft size={18} />
            Wróć do listy
          </Link>
        </footer>
      </article>

      {requestTutorId === tutorId && (
        <TutorRequest
          key={tutorId}
          tutor={tutor}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          onClose={closeRequest}
        />
      )}
    </div>
  )
}

export default TutorDetailsPage
