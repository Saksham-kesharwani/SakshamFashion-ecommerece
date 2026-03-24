import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './ProductHomepageCard.module.css';
import { useCart } from '../../../hooks/useCart';
import { useNavigate } from 'react-router-dom';
import { FiShoppingCart, FiZap, FiX } from 'react-icons/fi';

const ProductHomepageCard = ({ product, images, title, discountedPrice, originalPrice, discountPercent }) => {
    const [isHovered, setIsHovered] = useState(false); // Move state up for clarity if needed, but keeping it here is fine.
    const { cart, addToCart } = useCart();
    const navigate = useNavigate();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [showSizeSelector, setShowSizeSelector] = useState(false);
    const [pendingAction, setPendingAction] = useState(null); // 'cart' or 'buy'
    const sizes = (product && product.sizes && product.sizes.length > 0) ? product.sizes : ['S', 'M', 'L', 'XL', 'XXL'];
    
    const isTotalOutOfStock = product?.stock === 0;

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

    const handleActionClick = (e, action) => {
        e.preventDefault();
        e.stopPropagation();
        setPendingAction(action);
        setShowSizeSelector(true);
    };

    const handleSizeSelect = (size) => {
        const item = product || { _id: product?._id, images, title, discountedPrice, originalPrice, discountPercent };
        addToCart(item, size, 1);

        if (pendingAction === 'buy') {
            navigate('/cart');
        }

        setShowSizeSelector(false);
        setPendingAction(null);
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
                                loading="lazy"
                                className={`${styles.productImage} ${index === currentImageIndex ? styles.activeImage : styles.inactiveImage}`}
                            />
                        ))
                    ) : (
                        <div className={styles.placeholderImage}>No Image</div>
                    )}
                    
                    {isTotalOutOfStock && (
                        <div className={styles.outOfStockOverlay}>
                            <div className={styles.outOfStockText}>OUT OF STOCK</div>
                        </div>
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
                    <div className={`${styles.actionButtons} ${isTotalOutOfStock ? styles.btnDisabled : ''}`}>
                        <button
                            className={styles.cartBtn}
                            title={isTotalOutOfStock ? "Out of Stock" : "Add to Cart"}
                            onClick={(e) => !isTotalOutOfStock && handleActionClick(e, 'cart')}
                            disabled={isTotalOutOfStock}
                        >
                            <FiShoppingCart />
                        </button>
                        <button
                            className={styles.buyNowBtn}
                            onClick={(e) => !isTotalOutOfStock && handleActionClick(e, 'buy')}
                            disabled={isTotalOutOfStock}
                        >
                            <FiZap /> {isTotalOutOfStock ? 'Sold Out' : 'Buy Now'}
                        </button>
                    </div>

                    {/* Size Selector Overlay */}
                    {showSizeSelector && (
                        <div className={styles.sizeOverlay} onClick={(e) => {
                            e.preventDefault();
                            setShowSizeSelector(false);
                        }}>
                            <div className={styles.sizeSelector} onClick={(e) => e.stopPropagation()}>
                                <button
                                    className={styles.closeBtn}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        setShowSizeSelector(false)
                                    }}
                                >
                                    <FiX />
                                </button>
                                <h4>Select Size</h4>
                                <div className={styles.sizeOptions}>
                                    {sizes.map(size => {
                                        const sizeInfo = product?.sizeStock?.find(s => s.size === size);
                                        const isSizeOutOfStock = sizeInfo && sizeInfo.stock === 0;
                                        
                                        return (
                                            <button
                                                key={size}
                                                className={`${styles.sizeBtn} ${isSizeOutOfStock ? styles.sizeBtnDisabled : ''}`}
                                                disabled={isSizeOutOfStock}
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    e.stopPropagation();
                                                    if (!isSizeOutOfStock) handleSizeSelect(size);
                                                }}
                                            >
                                                {size}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    )}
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
                        ₹{discountedPrice}
                        {originalPrice && <span className={styles.mrp}>₹{originalPrice}</span>}
                        {discountPercent && <span className={styles.discount}>({discountPercent}% OFF)</span>}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default React.memo(ProductHomepageCard);
