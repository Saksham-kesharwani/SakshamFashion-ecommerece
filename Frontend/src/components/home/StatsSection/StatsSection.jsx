import React, { useState, useEffect } from 'react'
import styles from './StatsSection.module.css'
import { FaBox, FaTags, FaWarehouse } from 'react-icons/fa'
import axiosClient from '../../../api/axiosClient'
import StatCard from '../../ui/StatCard/StatCard'

function StatsSection() {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalCategories: 0,
        totalStock: 0
    })
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await axiosClient.get('/stats')
                setStats(response.data)
            } catch (error) {
                console.error('Error fetching stats:', error)
                // Fallback to mock data if API fails
                setStats({
                    totalProducts: 150,
                    totalCategories: 12,
                    totalStock: 2500
                })
            } finally {
                setLoading(false)
            }
        }

        fetchStats()
    }, [])

    const statItems = [
        {
            icon: <FaBox />,
            value: loading ? '...' : stats.totalProducts,
            label: 'Products',
            color: '#0066cc'
        },
        {
            icon: <FaTags />,
            value: loading ? '...' : stats.totalCategories,
            label: 'Categories',
            color: '#28a745'
        },
        {
            icon: <FaWarehouse />,
            value: loading ? '...' : stats.totalStock,
            label: 'In Stock',
            color: '#ffc107'
        }
    ]

    return (
        <section className={styles.statsSection}>
            <div className={styles.container}>
                <h2 className={styles.title}>Why Choose Saksham Fashion?</h2>
                <div className={styles.statsGrid}>
                    <StatCard
                        title="Products"
                        value={loading ? '...' : stats.totalProducts}
                        icon={<FaBox size={24} />}
                        colorScheme={{ bg: '#e0f2fe', color: '#0284c7' }}
                    />
                    <StatCard
                        title="Categories"
                        value={loading ? '...' : stats.totalCategories}
                        icon={<FaTags size={24} />}
                        colorScheme={{ bg: '#dcfce7', color: '#16a34a' }}
                    />
                    <StatCard
                        title="In Stock"
                        value={loading ? '...' : stats.totalStock}
                        icon={<FaWarehouse size={24} />}
                        colorScheme={{ bg: '#fef9c3', color: '#ca8a04' }}
                    />
                </div>
                <div className={styles.features}>
                    <div className={styles.feature}>
                        <h3>Premium Quality</h3>
                        <p>Handpicked fabrics and attention to detail in every piece</p>
                    </div>
                    <div className={styles.feature}>
                        <h3>Fast Delivery</h3>
                        <p>Quick and reliable shipping across India</p>
                    </div>
                    <div className={styles.feature}>
                        <h3>Easy Returns</h3>
                        <p>Hassle-free returns within 30 days of purchase</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default StatsSection