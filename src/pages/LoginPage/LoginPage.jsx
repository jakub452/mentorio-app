import styles from './LoginPage.module.css'

const LoginPage = ({ setLogged }) => {
    return (
        <div className={styles.loginPage}>
            <p>Zaloguj się!</p>
            <input type="text" name="email" id="email" placeholder='E-mail' className={styles.textInput} />
            <div className={styles.buttons}>
                <button onClick={() => { setLogged('user') }} className={styles.inputButton}>User</button>
                <button onClick={() => { setLogged('teacher') }} className={styles.inputButton}>Teacher</button>
            </div>
        </div>
    )
}

export default LoginPage