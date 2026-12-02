import { useState } from 'react'
import styles from './Navbar.module.css'
import logo from '../../assets/logo/mentorio-logo-ciemne-tlo.svg'
import { User } from 'lucide-react'
import { useNavigate } from 'react-router'
import Hamburger from './Hamburger/Hamburger'

const Navbar = ({ auth }) => {
    const navigate = useNavigate()
    const [isVisible, setIsVisible] = useState(false)
    return (
        <div className={styles.navbar}>
            <div className={styles.wrapper}>
                <img src={logo} alt="Mentorio - strona główna" className={styles.logo} onClick={() => {navigate("/")}}/>                    
                <div className={styles.user}>
                    <User className={styles.icon} size={40} onClick={() => setIsVisible(!isVisible)}/>
                    <Hamburger isVisible={isVisible} setIsVisible={setIsVisible} auth={auth}/>
                </div>
            </div>            
        </div>
    )
}

export default Navbar