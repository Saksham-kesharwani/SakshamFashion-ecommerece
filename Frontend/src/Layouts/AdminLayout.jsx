import React from 'react'
import { Outlet } from 'react-router-dom'
import styles from './AdminLayout.module.css'
import AdminHeader from './AdminHeader'
import AdminSidebar from './AdminSidebar'

function AdminLayout() {
  return (
    <div className={styles.adminContainer}>
      <AdminHeader />
      <div className={styles.adminContent}>
        <AdminSidebar />
        <main className={styles.mainContent}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminLayout