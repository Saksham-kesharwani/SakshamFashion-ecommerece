import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FiSettings, FiPackage, FiImage, FiShoppingCart, FiUsers, FiFolder, FiTrendingUp, FiChevronLeft, FiChevronRight, FiGrid } from 'react-icons/fi'
import styles from './AdminSidebar.module.css'

function AdminSidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  const menuItems = [
    { label: 'Dashboard', path: '/admin', icon: <FiGrid size={20} /> },
    { label: 'Products', path: '/admin/products', icon: <FiPackage size={20} /> },
    { label: 'Banners', path: '/admin/banners', icon: <FiImage size={20} /> },
    { label: 'Orders', path: '/admin/orders', icon: <FiShoppingCart size={20} /> },
    { label: 'Customers', path: '/admin/customers', icon: <FiUsers size={20} /> },
    { label: 'Categories', path: '/admin/categories', icon: <FiFolder size={20} /> },
    { label: 'Analytics', path: '/admin/analytics', icon: <FiTrendingUp size={20} /> },
    { label: 'Settings', path: '/admin/settings', icon: <FiSettings size={20} /> },
  ]

  return (
    <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
      <nav className={styles.menu}>
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`${styles.menuItem} ${location.pathname === item.path ? styles.active : ''}`}
            title={collapsed ? item.label : ''}
          >
            <span className={styles.icon}>{item.icon}</span>
            {!collapsed && <span className={styles.label}>{item.label}</span>}
          </Link>
        ))}
      </nav>

      <button
        className={styles.toggleBtn}
        onClick={() => setCollapsed(!collapsed)}
        aria-label="Toggle sidebar"
      >
        {collapsed ? <FiChevronRight size={20} /> : <FiChevronLeft size={20} />}
      </button>
    </aside>
  )
}

export default AdminSidebar;