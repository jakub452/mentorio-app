import { Link } from 'react-router'
import { Outlet } from "react-router";
import styles from './Main.module.css'
const Main = ({ logged }) => {
  return (
    <div className={styles.main}>
      <div className={styles.landingpage}>
        <p className={styles.title}>
          Skróty:
        </p>
        <div className={styles.list}>
          <Link to={'/home/user'}>Wyświetl korepetytorów</Link>
          { logged === 'teacher' && <Link to={'/home/teacher'}>Wyświetl Prośby</Link> }
        </div>
      </div>
      <div className={styles.outlet}>
        <Outlet />
      </div>
    </div>
  )
}

export default Main