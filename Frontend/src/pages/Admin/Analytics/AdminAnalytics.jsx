import React from 'react'
import styles from './AdminAnalytics.module.css'
import templateStyles from '../AdminPageTemplate.module.css'
import { FiTrendingUp, FiShoppingBag, FiUsers, FiDollarSign } from 'react-icons/fi'
import StatCard from '../../../components/ui/StatCard/StatCard'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'

function AdminAnalytics() {
    const topProducts = [
        { id: '1', name: 'Cotton Linen Shirt', sales: 124, revenue: '₹99,076', growth: '+15%' },
        { id: '2', name: 'Slim Fit Jeans', sales: 98, revenue: '₹146,802', growth: '+8%' },
        { id: '3', name: 'Graphic Printed Tee', sales: 85, revenue: '₹42,415', growth: '+22%' },
        { id: '4', name: 'Summer Floral Dress', sales: 72, revenue: '₹107,928', growth: '+5%' },
        { id: '5', name: 'Leather Crossbody Bag', sales: 64, revenue: '₹127,936', growth: '-2%' },
    ];

    return (
        <div className={templateStyles.adminPage}>
            <div className={styles.header}>
                <h1>Analytics & Reports</h1>
            </div>

            <div className={styles.statsGrid}>
                <StatCard
                    title="Total Revenue"
                    value="₹4,28,540"
                    icon={<FiDollarSign size={20} />}
                    trend="+18.2%"
                    trendType="positive"
                    colorScheme={{ bg: '#e0e7ff', color: '#4338ca' }}
                />
                <StatCard
                    title="Total Orders"
                    value="1,245"
                    icon={<FiShoppingBag size={20} />}
                    trend="+12.5%"
                    trendType="positive"
                    colorScheme={{ bg: '#dcfce7', color: '#15803d' }}
                />
                <StatCard
                    title="Conversion Rate"
                    value="3.24%"
                    icon={<FiTrendingUp size={20} />}
                    trend="+0.8%"
                    trendType="positive"
                    colorScheme={{ bg: '#fef9c3', color: '#a16207' }}
                />
                <StatCard
                    title="New Customers"
                    value="452"
                    icon={<FiUsers size={20} />}
                    trend="+24.1%"
                    trendType="positive"
                    colorScheme={{ bg: '#f3e8ff', color: '#7e22ce' }}
                />
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Top Performing Products</h2>
                <AdminTable
                    data={topProducts}
                    columns={[
                        { header: 'Rank', render: (_, idx) => idx + 1, width: '60px' },
                        { header: 'Product Name', accessor: 'name', className: styles.productName },
                        { header: 'Sales Volume', accessor: 'sales' },
                        { header: 'Total Revenue', accessor: 'revenue' },
                        { 
                            header: 'Growth', 
                            render: (row) => (
                                <span className={row.growth.startsWith('+') ? styles.positive : styles.negative}>
                                    {row.growth}
                                </span>
                            ) 
                        }
                    ]}
                />
            </div>
            
            <div className={styles.chartsPlaceholder}>
                <div className={styles.placeholderBox}>
                    <p>Sales Trends Visualization</p>
                    <span>(Graph component would go here)</span>
                </div>
                <div className={styles.placeholderBox}>
                    <p>Customer Demographics</p>
                    <span>(Pie chart component would go here)</span>
                </div>
            </div>
        </div>
    )
}

export default AdminAnalytics