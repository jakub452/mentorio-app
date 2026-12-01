import styles from './TeacherDetailsPanel.module.css'
import logo from '../../../assets/logo/mentorio-znak.svg'
import { Check, X } from 'lucide-react'

const TeacherDetailsPanel = ({ request }) => {

    return (
        <div className={styles.info}>
            <div className={styles.top}>
                <div className={styles.left}>
                    <img className={styles.icon} src={logo} alt={`website logo`} />
                    <div className={styles.infoText}>
                        <p className={styles.name}>{request.name}</p>
                        <p className={styles.major}>{`Kontakt: ${request.email || request.phone}`}</p>
                    </div>
                </div>
                <div className={styles.infoPrice}>
                    <p className={styles.price}>{`${request.time}min`}</p>
                </div>
            </div>
            <div className={styles.main}>
                <p>Wiadomość:</p>
                <p className={styles.description}>{`${request.description}`}</p>
            </div>
            <div className={styles.footer}>
                <button className={`${styles.submit} ${styles.accept}`}>
                    <Check />
                    Akceptuj
                </button>
                <button className={`${styles.submit} ${styles.decline}`}>
                    <X />
                    Odrzuć
                </button>
            </div>
        </div>
    )
}

export default TeacherDetailsPanel