import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/layout/Navbar/NavBar'
import Footer from '../components/layout/Footer/Footer'
import styles from './Layout.module.css'

function Layout() {
  return (
    <div className={styles.layout}>
      <Navbar />
      <main className={styles.mainContent}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout;