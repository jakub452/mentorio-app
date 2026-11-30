import styles from './Main.module.css'
import TeacherPage from './TeacherPage/TeacherPage'
import UserPage from './UserPage/UserPage'


const Main = ({ logged }) => {

  return (
    <div className={styles.main}>
      {
        logged === 'user' ? (
          <UserPage />
        ) : (
          <TeacherPage />
        )
      }
    </div>
  )
}

export default Main