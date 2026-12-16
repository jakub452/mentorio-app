import { ChevronRight } from 'lucide-react'
import styles from './TeacherPanelList.module.css'
import logo from '../../../assets/logo/mentorio-znak.svg'

const TeacherPanelList = ({ request, status, onSelect, isActive }) => {
  return (
    <div className={`${styles.item} ${isActive ? styles.active : ''}`}>
      <button
        type="button"
        className={styles.button}
        aria-current={isActive ? 'true' : undefined}
        onClick={onSelect}
      >
        <div className={styles.left}>
          <img className={styles.icon} src={logo} alt="Ikona zgłoszenia" />
          <div className={styles.info}>
            <p className={styles.name}>{request.name}</p>
            <p className={styles.contact}>{`Kontakt: ${request.email || request.phone}`}</p>
            {status && (
              <span className={status === 'accepted' ? styles.acceptedTag : styles.declinedTag}>
                {status === 'accepted' ? 'Zaakceptowano' : 'Odrzucono'}
              </span>
            )}
          </div>
        </div>
        <div className={styles.right}>
          <span className={styles.duration}>{`${request.time} min`}</span>
          <ChevronRight size={22} />
        </div>
      </button>
    </div>
  )
}

export default TeacherPanelList
