import { useNavigate } from 'react-router'
import styles from './LoginPage.module.css'
import { useRef } from 'react';

const LoginPage = ({ setLogged, setEmail }) => {

    const navigate = useNavigate();
    const ref = useRef()


    const handleLogin = (login) => {

        localStorage.setItem('logged', login)
        localStorage.setItem('email', ref.current.value)
        setLogged(login)
        setEmail(ref.current.value)
        navigate(`/home/${login}`)
    }
    return (
        <div className={styles.loginPage}>
            <p className={styles.title}>Zaloguj się</p>
            <p className={styles.subTitle}>podaj adres email:</p>
            <input type="text" name="email" id="email" placeholder='E-mail' className={styles.textInput} autoComplete='off' ref={ref} />
            <div className={styles.buttons}>
                <button onClick={() => { handleLogin('user') }} className={styles.inputButton}>Kontynuuj jako Uczeń</button>
                <button onClick={() => { handleLogin('teacher') }} className={styles.inputButton}>Kontynuuj jako Nauczyciel</button>
            </div>
        </div>
    )
}

export default LoginPage