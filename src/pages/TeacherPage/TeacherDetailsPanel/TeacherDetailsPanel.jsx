import { Check, X } from 'lucide-react'
import logo from '../../../assets/logo/mentorio-znak.svg'
import { formatDayLabel, formatTimeValue } from '../../../components/Calendar/format'
import styles from './TeacherDetailsPanel.module.css'

const TeacherDetailsPanel = ({ request, status, onDecision }) => {
  const modeLabel = request.mode === 'online' ? 'Online' : 'Stacjonarnie'

  return (
    <div className={styles.info}>
      <div className={styles.top}>
        <div className={styles.left}>
          <img className={styles.icon} src={logo} alt="Mentorio" />
          <div className={styles.infoText}>
            <h2 className={styles.name}>{request.name}</h2>
            <p className={styles.contact}>{`Kontakt: ${request.email || request.phone}`}</p>
            <div className={styles.tags}>
              {request.subject && <span className={styles.tag}>{request.subject}</span>}
              <span className={styles.tag}>{modeLabel}</span>
              {request.selectedDate && (
                <span className={styles.tag}>
                  {formatDayLabel(request.selectedDate.day)} · {formatTimeValue(request.selectedDate.time)}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className={styles.durationBox}>
          <span className={styles.duration}>{`${request.time} min`}</span>
        </div>
      </div>

      <div className={styles.main}>
        <p className={styles.messageLabel}>Wiadomość od ucznia:</p>
        <p className={styles.description}>{request.description}</p>
      </div>

      {status && (
        <p className={status === 'accepted' ? styles.statusAccepted : styles.statusDeclined}>
          {status === 'accepted'
            ? 'Zgłoszenie zostało zaakceptowane.'
            : 'Zgłoszenie zostało odrzucone.'}
        </p>
      )}

      <div className={styles.footer}>
        <button
          type="button"
          className={`${styles.actionBtn} ${styles.accept}`}
          disabled={status === 'accepted'}
          onClick={() => onDecision('accepted')}
        >
          <Check size={18} />
          Akceptuj
        </button>
        <button
          type="button"
          className={`${styles.actionBtn} ${styles.decline}`}
          disabled={status === 'declined'}
          onClick={() => onDecision('declined')}
        >
          <X size={18} />
          Odrzuć
        </button>
      </div>
    </div>
  )
}

export default TeacherDetailsPanel
