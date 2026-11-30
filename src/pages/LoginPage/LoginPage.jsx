import { useNavigate } from 'react-router'
import styles from './LoginPage.module.css'

const LoginPage = ({ setLogged }) => {

    const navigate = useNavigate();

    const handleLogin = (login) => {
        localStorage.setItem('logged', login)
        setLogged(login)
        navigate('/home')
    }
    return (
        <div className={styles.loginPage}>
            <p>Zaloguj się!</p>
            <input type="text" name="email" id="email" placeholder='E-mail' className={styles.textInput} autoComplete='off'/>
            <div className={styles.buttons}>
                <button onClick={() => { handleLogin('user') }} className={styles.inputButton}>User</button>
                <button onClick={() => { handleLogin('teacher') }} className={styles.inputButton}>Teacher</button>
            </div>
        </div>
    )
}

export default LoginPage