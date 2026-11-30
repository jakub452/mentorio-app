import styles from './TeacherDetailsPanel.module.css'
import { useState } from 'react'
import logo from '../../../assets/logo/mentorio-znak.svg'
import { Check, X } from 'lucide-react'

const TeacherDetailsPanel = ({ request }) => {
    const [requestVisible, setRequestVisible] = useState(false)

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
                <button className={`${styles.submit} ${styles.accept}`} onClick={() => setRequestVisible(!requestVisible)}>
                    <Check />
                    Akceptuj
                </button>
                <button className={`${styles.submit} ${styles.decline}`} onClick={() => setRequestVisible(!requestVisible)}>
                    <X />
                    Odrzuć
                </button>
            </div>
        </div>
    )
}

export default TeacherDetailsPanel