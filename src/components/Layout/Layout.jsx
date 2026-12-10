import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import styles from './Layout.module.css'

const Layout = ({ auth, children }) => {
  return (
    <div className={styles.shell}>
      <Navbar auth={auth} />
      <main className={styles.main}>
        <div className={styles.container}>{children}</div>
      </main>
      <Footer auth={auth}/>
    </div>
  )
}

export default Layout
