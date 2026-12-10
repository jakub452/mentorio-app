import { Moon, Sun } from 'lucide-react'
import styles from './ChangeTheme.module.css'

const ChangeTheme = ({ auth }) => {
    const { theme, setTheme } = auth
    const cycleTheme = () => {
        const next = theme === 'light' ? 'dark' : 'light'
        setTheme(next)
    }
    return (
        <button type="button" className={styles.secondaryButton} onClick={cycleTheme}>
            {theme === 'dark' ? <Moon size={24}/> : theme === 'light' ? <Sun size={24}/> : ''}
        </button>
    )
}

export default ChangeTheme