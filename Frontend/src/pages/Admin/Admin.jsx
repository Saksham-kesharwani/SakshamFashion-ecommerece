import React from 'react'
import styles from './Admin.module.css'

function Admin() {
    return (
        <div className={styles.adminPage}>
            <h1 className={styles.title}>Admin Dashboard</h1>
            <p>Welcome to the administration panel. Use the navigation on the left (or header) to manage products, orders, etc.</p>
        </div>
    )
}

export default Admin;