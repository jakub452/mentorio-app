import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { ArrowLeft, Check, Send, X } from 'lucide-react'
import { getTutorById, tutors } from '../../api/fakeApi'
import TutorAvatar from '../../components/TutorAvatar/TutorAvatar'
import Calendar from '../../components/Calendar/Calendar'
import { formatDayLabel, formatTimeValue } from '../../components/Calendar/format'
import styles from './RequestFormPage.module.css'
import { handleError } from '../../utils/handleError'

const RequestFormPage = ({ auth }) => {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const draft = location.state?.draft

  const initialTutor = (id ? getTutorById(id) : null) || tutors[0]
  const [selectedTutorId, setSelectedTutorId] = useState(String(initialTutor.id))

  const initialDay = searchParams.get('day')
  const initialTime = Number(searchParams.get('time'))

  const [error, setError] = useState('')
  const emailRef = useRef(null)

  const [selectedDate, setSelectedDate] = useState(() =>
    initialDay && initialTime ? { day: initialDay, time: initialTime } : null
  )
  const [email, setEmail] = useState(auth?.email || '')
  const [mode, setMode] = useState(draft?.mode || 'online')
  const [duration, setDuration] = useState(draft?.duration || '60')
  const [description, setDescription] = useState(draft?.description || '')
  const [submittedData, setSubmittedData] = useState(null)

  useEffect(() => {
    if (id) {
      const found = getTutorById(id)
      if (!found) {
        navigate('/formularz', { replace: true })
      } else if (String(found.id) !== selectedTutorId) {
        setSelectedTutorId(String(found.id))
        setSelectedDate(null)
        setSubmittedData(null)
      }
    }
  }, [id, selectedTutorId, navigate])

  const tutor = getTutorById(selectedTutorId) || tutors[0]

  const handleTutorChange = (newId) => {
    setSelectedDate(null)
    setSubmittedData(null)
    navigate(`/formularz/${newId}`)
  }

  const handleReset = () => {
    setSelectedDate(null)
    setEmail(auth?.email || '')
    setMode('online')
    setDuration('60')
    setDescription('')
    setSubmittedData(null)
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!auth.logged) {
      const params = selectedDate ? `?day=${selectedDate.day}&time=${selectedDate.time}` : ''
      navigate('/logowanie', {
        state: {
          from: `/formularz/${tutor.id}${params}`,
          draft: { mode, duration, description },
        },
      })
      return
    }

    if (!email.trim()) {
      setError('Podaj adres e-mail')
      setSubmittedData(null)
      handleError(emailRef, 'Podaj adres e-mail')
      return
    }

    setError('')

    const payload = {
      tutorId: tutor.id,
      tutorName: tutor.name,
      email: email.trim() || 'nie podano',
      mode: mode === 'online' ? 'Online' : 'Stacjonarnie',
      duration: `${duration} min`,
      description: description.trim() || '(brak opisu)',
      selectedDate,
    }
    setSubmittedData(payload)
  }

  return (
    <div className={styles.page}>
      <nav className={styles.breadcrumbs} aria-label="Ścieżka powrotu">
        <Link to="/" className={styles.crumbLink}>Start</Link>
        <span aria-hidden="true">/</span>
        <Link to="/korepetytorzy" className={styles.crumbLink}>Korepetytorzy</Link>
        <span aria-hidden="true">/</span>
        <span className={styles.crumbCurrent}>Poproś o spotkanie</span>
      </nav>

      <div className={styles.card}>
        <header className={styles.header}>
          <h1 className={styles.title}>Poproś o spotkanie</h1>
          <p className={styles.subtitle}>
            Wypełnij pola poniżej, aby przygotować zgłoszenie do wybranego korepetytora. Pola oznaczone * są obowiązkowe.
          </p>
        </header>

        <div className={styles.tutorBanner}>
          <div className={styles.tutorBannerLeft}>
            <TutorAvatar imageUrl={tutor.imageUrl} name={tutor.name} size="sm" />
            <div className={styles.tutorBannerText}>
              <p className={styles.tutorName}>{tutor.name}</p>
              <p className={styles.tutorMeta}>
                {tutor.major} · {tutor.year} rok · {`${tutor.price} zł/h`}
                {tutor.price === 0 ? ' (Bezpłatnie)' : ''}
              </p>
            </div>
          </div>
          <Link to={`/korepetytorzy/${tutor.id}`} className={styles.profileLink}>
            Zobacz profil
          </Link>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.rowTwoCols}>
            <div className={styles.field}>
              <label htmlFor="tutor-select" className={styles.label}>
                Korepetytor *
              </label>
              <select
                id="tutor-select"
                name="tutorId"
                className={styles.control}
                value={selectedTutorId}
                onChange={(e) => handleTutorChange(e.target.value)}
              >
                {tutors.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} — {t.major} ({t.price} zł/h)
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="contact-email" className={styles.label}>
                Twój e-mail kontaktowy *
              </label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="np. jan.kowalski@student.edu.pl"
                className={styles.control}
                value={email}
                onChange={(e) => { setEmail(e.target.value); setError('') }}
              />
            </div>
          </div>

          <div className={styles.field}>
            <div className={styles.calendarLabelRow}>
              <span className={styles.label}>Termin spotkania</span>
              <span className={styles.hint}>
                {selectedDate
                  ? `Wybrano: ${formatDayLabel(selectedDate.day)}, godz. ${formatTimeValue(selectedDate.time)}`
                  : 'Wybierz wolny slot z kalendarza poniżej'}
              </span>
            </div>
            <Calendar
              key={tutor.id}
              id={tutor.id}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
            />
          </div>

          <div className={styles.rowTwoCols}>
            <fieldset className={styles.fieldset}>
              <legend className={styles.label}>Forma zajęć *</legend>
              <div className={styles.radioGroup}>
                <label className={styles.radioOption}>
                  <input
                    type="radio"
                    name="mode"
                    value="online"
                    checked={mode === 'online'}
                    onChange={(e) => setMode(e.target.value)}
                  />
                  <span>Online</span>
                </label>
                <label className={styles.radioOption}>
                  <input
                    type="radio"
                    name="mode"
                    value="irl"
                    checked={mode === 'irl'}
                    onChange={(e) => setMode(e.target.value)}
                  />
                  <span>Stacjonarnie</span>
                </label>
              </div>
            </fieldset>

            <div className={styles.field}>
              <label htmlFor="duration" className={styles.label}>
                Czas trwania *
              </label>
              <select
                id="duration"
                name="time"
                className={styles.control}
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option value="45">45 min</option>
                <option value="60">60 min</option>
                <option value="90">90 min</option>
              </select>
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="description" className={styles.label}>
              Z czym potrzebujesz pomocy? *
            </label>
            <textarea
              id="description"
              name="description"
              rows={5}
              required
              placeholder="Opisz krótko temat zajęć, np. pochodne funkcji złożonych, zadania na kolokwium..."
              className={styles.textarea}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className={styles.actions}>
            <button type="submit" className={styles.primaryButton}>
              <Send size={18} />
              Wyślij prośbę
            </button>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={handleReset}
            >
              Wyczyść formularz
            </button>
            <button
              type="button"
              className={styles.secondaryButton}
              onClick={() => navigate(`/korepetytorzy/${tutor.id}`)}
            >
              <ArrowLeft size={18} />
              Anuluj
            </button>
          </div>
        </form>

        {submittedData && !error && (
          <div className={styles.confirmation} role="alert">
            <p className={styles.confirmationTitle}>
              <Check size={20} /> Przygotowano prośbę o spotkanie (podgląd K2)
            </p>
            <p className={styles.confirmationDetails}>
              Korepetytor: <strong>{submittedData.tutorName}</strong> · Forma:{' '}
              <strong>{submittedData.mode}</strong> · Czas:{' '}
              <strong>{submittedData.duration}</strong>
              {submittedData.selectedDate
                ? ` · Termin: ${formatDayLabel(submittedData.selectedDate.day)} ${formatTimeValue(
                  submittedData.selectedDate.time
                )}`
                : ''}
            </p>
          </div>
        )}
        {error && (
          <div className={styles.errorBox} role="alert">
            <p className={styles.errorBoxTitle}>
              <X size={20} /> Nie udało się wysłać prośby
            </p>
            <p className={styles.errorBoxDetails}>{error}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default RequestFormPage
