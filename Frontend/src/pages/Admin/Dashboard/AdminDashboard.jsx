import React, { useState, useEffect } from 'react'
import styles from './AdminDashboard.module.css'
import tableStyles from '../AdminPageTemplate.module.css' 
import { FiDollarSign, FiPackage, FiTag, FiUsers } from 'react-icons/fi'
import StatCard from '../../../components/ui/StatCard/StatCard'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge'
import axiosClient from '../../../api/axiosClient'
import { toast } from 'react-toastify'

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axiosClient.get('/stats');
        setStats(res.data);
      } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        toast.error("Failed to load dashboard statistics");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return <div className={styles.dashboard}>Loading overview...</div>;
  }

  const {
    totalRevenue = 0,
    totalOrders = 0,
    totalProducts = 0,
    totalCustomers = 0,
    recentOrders = []
  } = stats || {};

  return (
    <div className={styles.dashboard}>
      <h1 className={styles.pageTitle}>Dashboard Overview</h1>
      
      <div className={styles.statsGrid}>
        
        <StatCard
            title="Total Revenue"
            value={`₹${totalRevenue.toLocaleString()}`}
            icon={<FiDollarSign size={22} strokeWidth={2.5} />}
            trendType="neutral"
            colorScheme={{ bg: '#e0e7ff', color: '#4f46e5' }}
        />
        
        <StatCard
            title="Total Orders"
            value={totalOrders.toString()}
            icon={<FiPackage size={22} strokeWidth={2.5} />}
            trendType="neutral"
            colorScheme={{ bg: '#fef3c7', color: '#d97706' }}
        />

        <StatCard
            title="Products"
            value={totalProducts.toString()}
            icon={<FiTag size={22} strokeWidth={2.5} />}
            trendType="neutral"
            colorScheme={{ bg: '#d1fae5', color: '#059669' }}
        />

        <StatCard
            title="Active Customers"
            value={totalCustomers.toString()}
            icon={<FiUsers size={22} strokeWidth={2.5} />}
            trendType="neutral"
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
                    render: (row) => <span style={{ fontWeight: '500' }}>#{row._id.slice(-6).toUpperCase()}</span>
                },
                {
                    header: 'Customer Name',
                    render: (row) => row.user?.name || 'Guest'
                },
                {
                    header: 'Date',
                    render: (row) => <span style={{ color: 'var(--admin-text-muted, #64748b)' }}>{new Date(row.createdAt).toLocaleDateString()}</span>
                },
                {
                    header: 'Total Amount',
                    render: (row) => <span style={{ fontWeight: '600' }}>₹{row.totalAmount}</span>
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