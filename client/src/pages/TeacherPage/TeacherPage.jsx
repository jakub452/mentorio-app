import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { getRequestById, requests } from '../../api/fakeRequests'
import TeacherPanelList from './TeacherPanelList/TeacherPanelList'
import TeacherDetailsPanel from './TeacherDetailsPanel/TeacherDetailsPanel'
import { barHandlers, useSlidingBar } from '../../utils/useSlidingBar'
import bar from '../../utils/slidingBar.module.css'
import styles from './TeacherPage.module.css'

const TeacherPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [decisions, setDecisions] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('decisions')) || {}
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem('decisions', JSON.stringify(decisions))
  }, [decisions])

  const activeRequest = id ? getRequestById(id) : requests[0]
  const listRef = useSlidingBar(activeRequest?.id)

  const handleDecision = (requestId, status) => {
    setDecisions((prev) => ({ ...prev, [requestId]: status }))
  }

  if (!activeRequest) {
    return (
      <div className={styles.notFound}>
        <h1 className={styles.notFoundTitle}>Nie znaleziono zgłoszenia</h1>
        <p className={styles.notFoundDesc}>
          Zgłoszenie <strong>#{id}</strong> nie istnieje.
        </p>
        <Link to="/zgloszenia" className={styles.notFoundLink}>
          Wróć do listy zgłoszeń
        </Link>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Panel nauczyciela — zgłoszenia</h1>
          <p className={styles.subtitle}>
            Przeglądaj prośby uczniów wczytane z <code>requests.json</code>. Kliknięcie zgłoszenia aktualizuje adres URL.
          </p>
        </div>
        <p className={styles.counter}>Zgłoszeń: <strong>{requests.length}</strong></p>
      </header>

      <div className={styles.wrapper}>
        <section
          ref={listRef}
          className={`${styles.listPanel} ${bar.bar}`}
          aria-label="Lista zgłoszeń"
          {...barHandlers}
        >
          {requests.map((r) => (
            <TeacherPanelList
              key={r.id}
              request={r}
              status={decisions[r.id]}
              onSelect={() => navigate(`/zgloszenia/${r.id}`)}
              isActive={r.id === activeRequest.id}
            />
          ))}
        </section>

        <section className={styles.detailsPanel} aria-label="Szczegóły zgłoszenia">
          <TeacherDetailsPanel
            request={activeRequest}
            status={decisions[activeRequest.id]}
            onDecision={(status) => handleDecision(activeRequest.id, status)}
          />
        </section>
      </div>
    </div>
  )
}

export default TeacherPage
