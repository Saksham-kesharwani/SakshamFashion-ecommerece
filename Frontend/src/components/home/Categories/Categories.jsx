import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import styles from './Categories.module.css'
import Categ from '../Categ/Categ'
import axiosClient from '../../../api/axiosClient'

function Categories() {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axiosClient.get('/products')
                const products = response.data

                // Extract unique categories
                const uniqueCategories = [...[...new Set(products.map(product => product.category))]
                    .filter(category => category) // Remove empty categories
                    .slice(0, 10), 'All'] // Show 10 categories + 'All'

                setCategories(uniqueCategories)
            } catch (error) {
                console.error('Error fetching categories:', error)
                // Fallback to some default categories
                setCategories(['T-Shirt', 'Jeans', 'Shirt', 'Sweater', 'Jacket', 'Pants', 'Hoodie', 'Dress', 'All'])
            } finally {
                setLoading(false)
            }
        }

        fetchCategories()
    }, [])

    if (loading) {
        return (
            <div className={styles.categories}>
                {/* Show a few skeletons while loading */}
                {Array.from({ length: 11 }, (_, i) => (
                    <div key={i} className={styles.loadingCategory}>
                        <div className={styles.loadingSkeleton}></div>
                    </div>
                ))}
            </div>
        )
    }

    return (
        <div className={styles.categories}>
            {categories.map((categoryName, index) => (
                <Categ key={index} name={categoryName} />
            ))}
        </div>
    )
}

export default Categories