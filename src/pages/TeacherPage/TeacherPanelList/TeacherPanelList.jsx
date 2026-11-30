import { ChevronRight } from 'lucide-react'
import styles from './TeacherPanelList.module.css'
import logo from '../../../assets/logo/mentorio-znak.svg'

const TeacherPanelList = ({ request, onSelect, isActive }) => {


  return (
    <div className={`${isActive ? styles.active : ''}`}>
      <button className={styles.button} onClick={onSelect}>
        <div className={styles.left}>
          <img className={styles.icon} src={logo} alt={`website logo`} />
          <div className={styles.info}>
            <p className={styles.name}>{request.name}</p>
            <p className={styles.major}>{`Kontakt: ${request.email || request.phone}`}</p>
          </div>
        </div>
        <div className={styles.right}>
          <p className={styles.price}>{`${request.time}min`}</p>
          <ChevronRight size={30} />
        </div>
      </button>
    </div>
  )
}

export default TeacherPanelList