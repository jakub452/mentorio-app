import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router'
import styles from './Hamburger.module.css'
const Hamburger = ({ isVisible, setIsVisible, auth }) => {
    const ref = useRef(null)
    const { logged, setLogged, email, setEmail } = auth;
    const navigate = useNavigate()

    useEffect(() => {
        const handleClick = e => {
            if (ref.current && !ref.current.contains(e.target)) {
                setIsVisible(false)
            }
        }
        const handleKey = e => {
            if (e.key === 'Escape') {
                setIsVisible(false)
            }
        }
        document.addEventListener('keydown', handleKey)
        document.addEventListener('mousedown', handleClick)

        return () => {
            document.removeEventListener('keydown', handleKey)
            document.removeEventListener('mousedown', handleClick)
        }        
    }, [])


    if (!isVisible) {
        return
    }
    return (
        <div className={styles.hamburger} ref={ref}>
            <p className={styles.email}>{email ? email : "Zaloguj się aby wyświetlić profil"}</p>
            <button
                className={styles.button}
                onClick={() => {
                    localStorage.removeItem('logged')
                    localStorage.removeItem('email')
                    setLogged(null)
                    setEmail(null)
                    navigate('/login')
                    setIsVisible(false)
                }}>
                {
                    logged ? 'Wyloguj' : 'Zaloguj'
                }
            </button>
        </div>
    )
}

export default Hamburger