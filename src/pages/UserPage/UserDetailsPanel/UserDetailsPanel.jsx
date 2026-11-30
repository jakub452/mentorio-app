import { Mail } from 'lucide-react'
import Calendar from '../../../components/Calendar/Calendar'
import styles from './UserDetailsPanel.module.css'
import { useState } from 'react'
import TutorRequest from './TutorRequest/TutorRequest'

const UserDetailsPanel = ({ tutor }) => {
    const [requestVisible, setRequestVisible] = useState(false)
    const [selectedDate, setSelectedDate] = useState(null)

    return (
        <div className={styles.info}>
            <TutorRequest requestVisible={requestVisible} setRequestVisible={setRequestVisible} tutor={tutor} selectedDate={selectedDate} setSelectedDate={setSelectedDate}/>
            <div className={styles.top}>
                <div className={styles.left}>
                    <img className={styles.icon} src={tutor.image} alt={`${tutor.name}'s image`} />
                    <div className={styles.infoText}>
                        <p className={styles.name}>{tutor.name}</p>
                        <p className={styles.major}>{`${tutor.major} - ${tutor.year} rok`}</p>
                    </div>
                </div>
                <div className={styles.infoPrice}>
                    <p className={styles.price}>{`${tutor.price}zł/h`}</p>
                </div>
            </div>
            <div className={styles.main}>
                <p className={styles.description}>{`"${tutor.description}"`}</p>
                <Calendar active={tutor.active} selectedDate={selectedDate} setSelectedDate={setSelectedDate}/>
            </div>
            <div className={styles.footer}>
                <button className={styles.submit} onClick={() => setRequestVisible(!requestVisible)}>
                    <Mail size={23} /> Poproś o spotkanie
                </button>
            </div>
        </div>
    )
}

export default UserDetailsPanel