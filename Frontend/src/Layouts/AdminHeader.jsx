import React from 'react'
import { FiUser } from 'react-icons/fi'
import styles from './AdminHeader.module.css'

function AdminHeader() {
  return (
    <header className={styles.adminHeader}>
      <div className={styles.headerContent}>
        <h1 className={styles.title}>Admin Panel</h1>
        <div className={styles.userInfo}>
          <span className={styles.userName}>Admin User</span>
          <div className={styles.userAvatar}>
            <FiUser size={20} />
          </div>
        </div>
      </div>
    </header>
  )
}

export default AdminHeader