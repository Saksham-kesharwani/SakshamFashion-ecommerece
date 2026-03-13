import React from 'react';
import { Link } from 'react-router-dom';
import { FaSpinner } from 'react-icons/fa';
import ProductHomepageCard from '../ProductHomepageCard';
import styles from './ProductSection.module.css';

const ProductSection = ({ 
    title, 
    products, 
    loading, 
    sectionKey, 
    sliderRef, 
    showNavigation = true 
}) => {
    if (products.length === 0 && !loading) return null;

    return (
        <div className={styles.section}>
            <h2 className={styles.heading}>{title}</h2>
            
            {loading ? (
                <div className={styles.loadingContainer}>
                    <FaSpinner className={styles.spinner} />
                    <p>Loading products...</p>
                </div>
            ) : (
                <>
                    <div className={styles.productSlider} ref={sliderRef}>
                        {products.map((elem) => (
                            <ProductHomepageCard 
                                key={elem._id} 
                                product={elem}
                                images={elem.images} 
                                title={elem.title} 
                                price={elem.price} 
                            />
                        ))} 
                    </div>
                    
                    <div className={styles.bottomControls}>
                        {showNavigation && products.length > 0 && (
                            <div className={styles.buttonContainer}>
                                <Link
                                    to={`/products?category=${encodeURIComponent(sectionKey === 'featured' ? 'All' : title)}`}
                                    className={styles.viewAllBtnBottom}
                                >
                                    View All
                                </Link>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default ProductSection;
