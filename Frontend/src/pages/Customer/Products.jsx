import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import styles from './Products.module.css';
import axiosClient from '../../api/axiosClient';
import ProductHomepageCard from '../../components/home/ProductHomepageCard';

function Products() {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState('all');
    
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const searchFromUrl = queryParams.get('search') || '';
    const categoryFromUrl = queryParams.get('category') || 'all';

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const response = await axiosClient.get('/products');
                setProducts(response.data);
                
                // Extract unique categories
                const uniqueCategories = ['all', ...new Set(response.data.map(p => p.category).filter(Boolean))];
                setCategories(uniqueCategories);
                
                setLoading(false);
            } catch (error) {
                console.error('Error fetching products:', error);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        let filtered = products;

        // Filter by category
        const cat = activeCategory !== 'all' ? activeCategory : (categoryFromUrl !== 'all' ? categoryFromUrl : null);
        if (cat) {
            filtered = filtered.filter(p => p.category?.toLowerCase() === cat.toLowerCase());
        }

        // Filter by search
        if (searchFromUrl) {
            filtered = filtered.filter(p => 
                p.title?.toLowerCase().includes(searchFromUrl.toLowerCase()) ||
                p.description?.toLowerCase().includes(searchFromUrl.toLowerCase()) ||
                p.category?.toLowerCase().includes(searchFromUrl.toLowerCase())
            );
        }

        setFilteredProducts(filtered);
    }, [products, searchFromUrl, categoryFromUrl, activeCategory]);

    if (loading) {
        return <div className={styles.loading}>Loading Products...</div>;
    }

    return (
        <div className={styles.productsPage}>
            <div className={styles.sidebar}>
                <h3 className={styles.filterTitle}>Categories</h3>
                <ul className={styles.categoryList}>
                    {categories.map(cat => (
                        <li 
                            key={cat} 
                            className={`${styles.categoryItem} ${(activeCategory === cat || (activeCategory === 'all' && categoryFromUrl === cat)) ? styles.active : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat.charAt(0).toUpperCase() + cat.slice(1)}
                        </li>
                    ))}
                </ul>
            </div>
            
            <div className={styles.mainContent}>
                <div className={styles.header}>
                    <h2 className={styles.title}>
                        {searchFromUrl ? `Search results for "${searchFromUrl}"` : (categoryFromUrl !== 'all' ? `${categoryFromUrl} Collection` : 'Our Collection')}
                    </h2>
                    <span className={styles.count}>{filteredProducts.length} Products found</span>
                </div>

                {filteredProducts.length > 0 ? (
                    <div className={styles.productGrid}>
                        {filteredProducts.map(product => (
                            <ProductHomepageCard 
                                key={product._id}
                                product={product}
                                images={product.images}
                                title={product.title}
                                price={product.price}
                            />
                        ))}
                    </div>
                ) : (
                    <div className={styles.noResults}>
                        <h3>No products found</h3>
                        <p>Try adjusting your search or filters.</p>
                        <button className={styles.resetBtn} onClick={() => {setActiveCategory('all');}}>Reset Filters</button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Products;
