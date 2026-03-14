import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './ProductHomepageCard.module.css';
import { useCart } from '../../../hooks/useCart';

const CartIcon = () => (
    <svg
        stroke="currentColor"
        fill="currentColor"
        strokeWidth="0"
        viewBox="0 0 576 512"
        height="1em"
        width="1em"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path d="M528.12 301.319l47.273-208C578.806 78.301 567.391 64 551.99 64H159.208l-9.166-44.81C147.758 8.021 137.93 0 126.529 0H24C10.745 0 0 10.745 0 24v16c0 13.255 10.745 24 24 24h69.883l70.248 343.435C147.325 417.1 136 435.222 136 456c0 30.928 25.072 56 56 56s56-25.072 56-56c0-15.674-6.447-29.835-16.824-40h209.647C430.447 426.165 424 440.326 424 456c0 30.928 25.072 56 56 56s56-25.072 56-56c0-22.172-12.888-41.332-31.579-50.405l5.517-24.276c3.413-15.018-8.002-29.319-23.403-29.319H218.117l-6.545-32h293.145c11.206 0 20.92-7.754 23.403-18.681z" />
    </svg>
);

const ProductHomepageCard = ({ product, images, title, price }) => {
    const { cart, addToCart } = useCart();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);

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
            onMouseEnter={() => setIsHovered(true)}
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
                </div>
            </Link>

            {/* Product Info */}
            <div className={styles.metaData}>

                <div className={styles.priceRow}>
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
                    <div className={styles.actionButtons}>
                        <button
                            className={styles.cartIcon}
                            title="Add to Cart"
                            onClick={handleAddToCart}
                        >
                            <CartIcon />
                        </button>
                        <button className={styles.buyNowBtn}>Buy Now</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default React.memo(ProductHomepageCard);