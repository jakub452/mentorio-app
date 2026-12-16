import { Link, useLocation } from 'react-router'
import { ChevronRight } from 'lucide-react'
import TutorAvatar from '../../../components/TutorAvatar/TutorAvatar'
import styles from './UserPanelList.module.css'

const UserPanelList = ({ tutor, isActive }) => {
  const { search } = useLocation()
  const isFree = tutor.price === 0

  return (
    <Link
      to={`/korepetytorzy/${tutor.id}${search}`}
      className={styles.card}
      aria-current={isActive ? 'true' : undefined}
    >
      <div className={styles.left}>
        <TutorAvatar imageUrl={tutor.imageUrl} name={tutor.name} size="sm" />
        <div className={styles.info}>
          <div className={styles.metaRow}>
            <h2 className={styles.name}>{tutor.name}</h2>
            <span className={styles.majorBadge}>
              {tutor.major} · {tutor.year} rok
            </span>
            {!tutor.imageUrl && (
              <span className={styles.mutedBadge}>Brak zdjęcia</span>
            )}
          </div>
          <p className={styles.offerTitle}>{tutor.title}</p>
        </div>
      </div>

      <div className={styles.right}>
        <div className={styles.priceBlock}>
          <span className={styles.price}>{`${tutor.price} zł/h`}</span>
          {isFree && <span className={styles.freeBadge}>Bezpłatnie</span>}
        </div>
        <ChevronRight size={20} className={styles.chevron} />
      </div>
    </Link>
  )
}

export default UserPanelList
