import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { CircleCheck, Clock, List, Search } from 'lucide-react'
import { getMyMeetings } from '../../api/fakeApi'
import heroImg from '../../assets/hero-students.jpg'
import styles from './StartPage.module.css'

const STATUS = {
  pending: { label: 'Czeka na odpowiedź', Icon: Clock, className: styles.statusPending },
  accepted: { label: 'Przyjęta', Icon: CircleCheck, className: styles.statusAccepted },
}

const formatMeetingDate = (iso) => {
  const date = new Date(iso)
  const day = date
    .toLocaleDateString('pl-PL', { weekday: 'short', day: '2-digit', month: '2-digit' })
    .replace('., ', ' ')
  const time = date.toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' })
  return `${day}, ${time}`
}

const focusSearch = () => document.getElementById('hero-search')?.focus()

const StartPage = () => {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const meetings = getMyMeetings()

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

      <section className={styles.meetings} aria-labelledby="meetings-heading">
        <div className={styles.meetingsHeader}>
          <h2 id="meetings-heading" className={styles.meetingsTitle}>
            Twoje spotkania
          </h2>
        </div>

        {meetings.length > 0 ? (
          <ul className={styles.meetingList}>
            {meetings.map((meeting) => {
              const status = STATUS[meeting.status] ?? STATUS.pending
              const { Icon } = status
              return (
                <li key={meeting.id} className={styles.meetingItem}>
                  <Link to={`/korepetytorzy/${meeting.tutorId}`} className={styles.meetingRow}>
                    <time dateTime={meeting.startsAt} className={styles.meetingDate}>
                      {formatMeetingDate(meeting.startsAt)}
                    </time>
                    <span className={styles.meetingWho}>
                      <span className={styles.meetingName}>{meeting.tutorName}</span>
                      <span className={styles.meetingSubject}> · {meeting.subject}</span>
                    </span>
                    <span className={`${styles.meetingStatus} ${status.className}`}>
                      <Icon size={16} aria-hidden="true" />
                      {status.label}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        ) : (
          <div className={styles.meetingsEmpty}>
            <p>
              Nie masz jeszcze zaplanowanych spotkań. Wyszukaj korepetytora i wybierz wolny
              termin w jego kalendarzu.
            </p>
            <button type="button" className={styles.emptyLink} onClick={focusSearch}>
              Wyszukaj korepetytora
            </button>
          </div>
        )}
      </section>
    </div>
  )
}

export default StartPage
