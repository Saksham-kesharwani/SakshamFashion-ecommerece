import React, { useState, useEffect } from 'react'
import styles from './AdminAnalytics.module.css'
import templateStyles from '../AdminPageTemplate.module.css'
import { FiTrendingUp, FiShoppingBag, FiUsers, FiDollarSign, FiBox } from 'react-icons/fi'
import StatCard from '../../../components/ui/StatCard/StatCard'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import axiosClient from '../../../api/axiosClient'
import { toast } from 'react-toastify'

import { 
    ResponsiveContainer, 
    AreaChart, 
    Area, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    PieChart, 
    Pie, 
    Cell,
    Legend
} from 'recharts';

function AdminAnalytics() {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await axiosClient.get('/stats');
                setStats(res.data);
            } catch (error) {
                console.error("Error fetching analytics stats:", error);
                toast.error("Failed to load analytics data");
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return <div className={templateStyles.adminPage}>Loading analytics...</div>;
    }

    const {
        totalRevenue = 0,
        totalOrders = 0,
        totalCustomers = 0,
        totalProducts = 0,
        topProducts = [],
        salesTrends = [],
        demographics = []
    } = stats || {};

    // Format sales trends data for Recharts
    const chartData = salesTrends.map(item => ({
        name: new Date(item._id).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }),
        revenue: item.revenue,
        orders: item.orders
    }));

    // Pie chart colors
    const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

    return (
        <div className={templateStyles.adminPage}>
            <div className={styles.header}>
                <h1>Analytics & Reports</h1>
            </div>

            <div className={styles.statsGrid}>
                <StatCard
                    title="Total Revenue"
                    value={`₹${totalRevenue.toLocaleString()}`}
                    icon={<FiDollarSign size={20} />}
                    trendType="neutral"
                    colorScheme={{ bg: '#e0e7ff', color: '#4338ca' }}
                />
                <StatCard
                    title="Total Orders"
                    value={totalOrders.toLocaleString()}
                    icon={<FiShoppingBag size={20} />}
                    trendType="neutral"
                    colorScheme={{ bg: '#dcfce7', color: '#15803d' }}
                />
                <StatCard
                    title="Total Products"
                    value={totalProducts.toLocaleString()}
                    icon={<FiBox size={20} />}
                    trendType="neutral"
                    colorScheme={{ bg: '#fef9c3', color: '#a16207' }}
                />
                <StatCard
                    title="Total Customers"
                    value={totalCustomers.toLocaleString()}
                    icon={<FiUsers size={20} />}
                    trendType="neutral"
                    colorScheme={{ bg: '#f3e8ff', color: '#7e22ce' }}
                />
            </div>

            <div className={styles.chartsContainer}>
                <div className={styles.chartBox}>
                    <h3 className={styles.chartTitle}>Sales Trends (Last 14 Days)</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis 
                                dataKey="name" 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{fill: '#64748b', fontSize: 12}} 
                                dy={10}
                            />
                            <YAxis 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{fill: '#64748b', fontSize: 12}}
                                tickFormatter={(value) => `₹${value >= 1000 ? value/1000 + 'k' : value}`}
                            />
                            <Tooltip 
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                            />
                            <Area 
                                type="monotone" 
                                dataKey="revenue" 
                                stroke="#6366f1" 
                                strokeWidth={2}
                                fillOpacity={1} 
                                fill="url(#colorRev)" 
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className={styles.chartBox}>
                    <h3 className={styles.chartTitle}>Customer Demographics (By City)</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={demographics}
                                cx="50%"
                                cy="45%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="count"
                                nameKey="_id"
                            >
                                {demographics.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" height={36}/>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Top Performing Products</h2>
                <AdminTable
                    data={topProducts}
                    emptyMessage="No sales data available yet."
                    columns={[
                        { header: 'Rank', render: (_, idx) => idx + 1, width: '60px' },
                        { header: 'Product Name', accessor: 'name', className: styles.productName },
                        { header: 'Sales Volume', accessor: 'sales' },
                        { header: 'Total Revenue', render: (row) => `₹${row.revenue.toLocaleString()}` },
                        { 
                            header: 'Growth', 
                            render: () => (
                                <span className={styles.positive}>
                                    +--%
                                </span>
                            ) 
                        }
                    ]}
                />
            </div>
        </div>
    )
}

export default AdminAnalytics