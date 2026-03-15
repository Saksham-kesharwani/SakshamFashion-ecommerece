import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './ProductHomepageCard.module.css';
import { useCart } from '../../../hooks/useCart';
import { FiShoppingCart, FiZap } from 'react-icons/fi';

const ProductHomepageCard = ({ product, images, title, price }) => {
    const [isHovered, setIsHovered] = useState(false); // Move state up for clarity if needed, but keeping it here is fine.
    const { cart, addToCart } = useCart();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        let interval;
        if (isHovered && images && images.length > 1) {
            interval = setInterval(() => {
                setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
            }, 900); // Cycle every 1 second
        } else {
            setCurrentImageIndex(0);
        }

        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isHovered, images]);

    const handleAddToCart = () => {
        const currentImage = images && images.length > 0 ? images[0] : '';
        addToCart(product || { images, title, price }, "M", 1);
        console.log(cart);
    };

    return (
        <div
            className={styles.card}
            onMouseEnter={() => {
                if (window.innerWidth > 768) setIsHovered(true);
            }}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Product Image */}
            <Link
                to={`/product/${product?._id}`}
                className={styles.linkContainer}
                style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
            >
                <div className={styles.imageContainer}>
                    {images && images.length > 0 ? (
                        images.map((img, index) => (
                            <img
                                key={index}
                                src={img}
                                alt={`${title} ${index + 1}`}
                                className={`${styles.productImage} ${index === currentImageIndex ? styles.activeImage : styles.inactiveImage}`}
                            />
                        ))
                    ) : (
                        <div className={styles.placeholderImage}>No Image</div>
                    )}
                    <div className={styles.badge}>Trending</div>

                    {/* Image indicators */}
                    {images && images.length > 1 && isHovered && (
                        <div className={styles.indicators}>
                            {images.map((_, index) => (
                                <div
                                    key={index}
                                    className={`${styles.indicator} ${index === currentImageIndex ? styles.activeIndicator : ''}`}
                                />
                            ))}
                        </div>
                    )}

                    {/* Hover actions - Overlay above metadata */}
                    <div className={styles.actionButtons}>
                        <button
                            className={styles.cartBtn}
                            title="Add to Cart"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleAddToCart();
                            }}
                        >
                            <FiShoppingCart />
                        </button>
                        <button 
                            className={styles.buyNowBtn}
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                // Add buy now logic
                            }}
                        >
                            <FiZap /> Buy Now
                        </button>
                    </div>
                </div>
            </Link>

            {/* Product Info */}
            <div className={styles.metaData}>
                <div className={styles.titleInfo}>
                    <Link
                        to={`/product/${product?._id}`}
                        style={{ textDecoration: 'none', color: 'inherit' }}
                    >
                        <h3 className={styles.title}>{title}</h3>
                    </Link>
                    <span className={styles.price}>
                        ₹{price}
                        <span className={styles.mrp}>₹1000</span>
                        <span className={styles.discount}>(33% OFF)</span>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default React.memo(ProductHomepageCard);