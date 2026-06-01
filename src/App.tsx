import { useState } from 'react'
import Header from './components/Header/Header'
import Sidebar from './components/Sidebar/Sidebar'
import RetailISTOutwardUpload from './pages/RetailISTOutwardUpload/RetailISTOutwardUpload'
import styles from './App.module.css'

export type PageId = 'retailDataInput' | 'retailProductionPlan' | 'retailISTOutward'

function App() {
  const [activePage, setActivePage] = useState<PageId>('retailISTOutward')

  return (
    <div className={styles.app}>
      <Header />
      <div className={styles.mainContainer}>
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <main className={styles.pageContent}>
          {activePage === 'retailISTOutward' && <RetailISTOutwardUpload />}
          {activePage !== 'retailISTOutward' && (
            <div className={styles.placeholder}>
              <p>This section is not yet implemented.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
