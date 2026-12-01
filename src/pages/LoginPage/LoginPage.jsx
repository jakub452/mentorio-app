import { useNavigate } from 'react-router'
import styles from './LoginPage.module.css'
import { useRef} from 'react';

const LoginPage = ({ setLogged, setEmail }) => {

    const navigate = useNavigate();
    const ref = useRef()


    const handleLogin = (login) => {
        
        localStorage.setItem('logged', login)
        localStorage.setItem('email', ref.current.value)
        setLogged(login)
        setEmail(ref.current.value)
        navigate('/home')
    }
    return (
        <div className={styles.loginPage}>
            <p>Zaloguj się!</p>
            <input type="text" name="email" id="email" placeholder='E-mail' className={styles.textInput} autoComplete='off' ref={ref}/>
            <div className={styles.buttons}>
                <button onClick={() => { handleLogin('user') }} className={styles.inputButton}>User</button>
                <button onClick={() => { handleLogin('teacher') }} className={styles.inputButton}>Teacher</button>
            </div>
        </div>
    )
}

export default LoginPage