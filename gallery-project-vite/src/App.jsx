import styles from './app.module.scss'
import Gallery from './components/Gallery'
import Header from './components/Header'

function App() {

  return (
    <div className={styles.appWrapper}>
      <Header label="My Gallery"/>
      <Gallery />
    </div>
  )
}

export default App
