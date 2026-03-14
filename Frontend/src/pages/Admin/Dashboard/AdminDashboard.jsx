import React from 'react'
import styles from './AdminDashboard.module.css'
import tableStyles from '../AdminPageTemplate.module.css' 
import { FiDollarSign, FiPackage, FiTag, FiUsers } from 'react-icons/fi'
import StatCard from '../../../components/ui/StatCard/StatCard'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge'

function AdminDashboard() {
  const recentOrders = [
    { id: '#ORD-001', customer: 'John Doe', date: '2023-10-25', total: '₹1,299', status: 'Shipped' },
    { id: '#ORD-002', customer: 'Jane Smith', date: '2023-10-24', total: '₹2,499', status: 'Pending' },
    { id: '#ORD-003', customer: 'Alice Johnson', date: '2023-10-23', total: '₹899', status: 'Delivered' },
    { id: '#ORD-004', customer: 'Bob Brown', date: '2023-10-22', total: '₹3,150', status: 'Shipped' },
    { id: '#ORD-005', customer: 'Charlie Davis', date: '2023-10-21', total: '₹499', status: 'Pending' }
  ];

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.pageTitle}>Dashboard Overview</h1>
      
      <div className={styles.statsGrid}>
        
        <StatCard
            title="Total Revenue"
            value="₹45,850"
            icon={<FiDollarSign size={22} strokeWidth={2.5} />}
            trend="+12.5%"
            trendType="positive"
            colorScheme={{ bg: '#e0e7ff', color: '#4f46e5' }}
        />
        
        <StatCard
            title="Total Orders"
            value="156"
            icon={<FiPackage size={22} strokeWidth={2.5} />}
            trend="+5.2%"
            trendType="positive"
            colorScheme={{ bg: '#fef3c7', color: '#d97706' }}
        />

        <StatCard
            title="Products"
            value="48"
            icon={<FiTag size={22} strokeWidth={2.5} />}
            trend="0.0%"
            trendType="neutral"
            colorScheme={{ bg: '#d1fae5', color: '#059669' }}
        />

        <StatCard
            title="Active Customers"
            value="89"
            icon={<FiUsers size={22} strokeWidth={2.5} />}
            trend="-2.4%"
            trendType="negative"
            colorScheme={{ bg: '#fee2e2', color: '#dc2626' }}
        />

      </div>

      <div className={tableStyles.adminPage} style={{ marginTop: '32px' }}>
        <h2 style={{ fontSize: '18px', color: 'var(--admin-text-main, #0f172a)', marginBottom: '16px', fontWeight: '600' }}>Recent Orders</h2>
        
        <AdminTable
            data={recentOrders}
            emptyMessage="No recent orders."
            columns={[
                {
                    header: 'Order ID',
                    render: (row) => <span style={{ fontWeight: '500' }}>{row.id}</span>
                },
                {
                    header: 'Customer Name',
                    accessor: 'customer'
                },
                {
                    header: 'Date',
                    render: (row) => <span style={{ color: 'var(--admin-text-muted, #64748b)' }}>{row.date}</span>
                },
                {
                    header: 'Total Amount',
                    render: (row) => <span style={{ fontWeight: '500' }}>{row.total}</span>
                },
                {
                    header: 'Status',
                    render: (row) => <StatusBadge status={row.status} />
                }
            ]}
        />
      </div>
    </div>
  )
}

export default AdminDashboard