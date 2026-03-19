import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './ProductDetails.module.css';
import axiosClient from '../../../api/axiosClient';
import { useCart } from '../../../hooks/useCart';
import { toast } from 'react-toastify';
import { FiShoppingCart, FiZap, FiArrowLeft, FiCheck } from 'react-icons/fi';

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
    const [showSizePrompt, setShowSizePrompt] = useState(false);
    const sizeSectionRef = useRef(null);
    const imageWrapperRef = useRef(null);
    const { addToCart } = useCart();

    const handleMouseMove = (e) => {
        const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;
        setZoomPosition({ x, y });
    };

    const handleMouseLeave = () => {
        setZoomPosition({ x: 50, y: 50 });
    };

    const handleImageScroll = (e) => {
        const scrollLeft = e.currentTarget.scrollLeft;
        const width = e.currentTarget.offsetWidth;
        const index = Math.round(scrollLeft / width);
        if (index !== selectedImageIndex && index >= 0 && product?.images && index < product.images.length) {
            setSelectedImageIndex(index);
        }
    };

    const scrollToImage = (index) => {
        setSelectedImageIndex(index);
        if (imageWrapperRef.current) {
            imageWrapperRef.current.scrollTo({
                left: index * imageWrapperRef.current.offsetWidth,
                behavior: 'smooth'
            });
        }
    };

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axiosClient.get(`/products/${id}`);
                setProduct(res.data);
                setSelectedImageIndex(0); // Reset index when product changes
            } catch (error) {
                console.error("Error fetching product:", error);
                toast.error("Product not found");
                navigate('/');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, navigate]);

    const scrollToSizeSection = () => {
        setShowSizePrompt(true);
        sizeSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const handleAddToCart = () => {
        if (!selectedSize) {
            scrollToSizeSection();
            return;
        }
        setShowSizePrompt(false);
        addToCart(product, selectedSize, 1);
    };

    const handleBuyNow = () => {
        if (!selectedSize) {
            scrollToSizeSection();
            return;
        }
        setShowSizePrompt(false);
        addToCart(product, selectedSize, 1);
        navigate('/cart');
    };

    if (loading) {
        return <div className={styles.loadingContainer}>Loading product details...</div>;
    }

    if (!product) return null;

    const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

    return (
        <div className={styles.detailsPage}>
            <div className={styles.container}>
                <button className={styles.backBtn} onClick={() => navigate(-1)}>
                    <FiArrowLeft /> Back
                </button>

                <div className={styles.productLayout}>
                    {/* Image Gallery */}
                    <div className={styles.gallerySection}>
                        <div className={styles.thumbnailsContainer}>
                            {product.images && product.images.map((img, index) => (
                                <div
                                    key={index}
                                    className={`${styles.thumbnailWrapper} ${selectedImageIndex === index ? styles.activeThumbnail : ''}`}
                                    onClick={() => scrollToImage(index)}
                                >
                                    <img src={img} alt={`${product.title} ${index + 1}`} className={styles.thumbnailImage} />
                                </div>
                            ))}
                        </div>
                        <div
                            className={styles.ImageWrapper}
                            ref={imageWrapperRef}
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                            onScroll={handleImageScroll}
                        >
                            {product.images && product.images.length > 0 ? (
                                product.images.map((img, index) => (
                                    <div key={index} className={styles.slide}>
                                        <img
                                            src={img}
                                            alt={`${product.title} ${index + 1}`}
                                            className={styles.mainImage}
                                            style={{ transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%` }}
                                        />
                                    </div>
                                ))
                            ) : (
                                <div className={styles.noImage}>No Image Available</div>
                            )}
                        </div>

                        {/* Pagination Dots */}
                        <div className={styles.paginationDots}>
                            {product.images && product.images.map((_, index) => (
                                <div
                                    key={index}
                                    className={`${styles.dot} ${selectedImageIndex === index ? styles.activeDot : ''}`}
                                    onClick={() => scrollToImage(index)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className={styles.infoSection}>
                        <div className={styles.badge}>{product.category}</div>
                        <h1 className={styles.title}>{product.title}</h1>
                        <div className={styles.priceRow}>
                            <span className={styles.price}>₹{product.discountedPrice}</span>
                            {product.originalPrice && <span className={styles.mrp}>₹{product.originalPrice}</span>}
                            {product.discountPercent && <span className={styles.discount}>({product.discountPercent}% OFF)</span>}
                        </div>
                        <p className={styles.taxInfo}>inclusive of all taxes</p>

                        <div className={styles.divider}></div>

                        <div className={`${styles.sizeSection} ${showSizePrompt && !selectedSize ? styles.sizeHighlight : ''}`} ref={sizeSectionRef}>
                            <div className={styles.sizeHeader}>
                                <h3>Select Size</h3>
                                <button className={styles.sizeGuideBtn}>Size Guide</button>
                            </div>
                            <div className={styles.sizeOptions}>
                                {sizes.map(size => (
                                    <button
                                        key={size}
                                        className={`${styles.sizeBtn} ${selectedSize === size ? styles.selectedSize : ''}`}
                                        onClick={() => { setSelectedSize(size); setShowSizePrompt(false); }}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                            {showSizePrompt && !selectedSize && <p className={styles.sizeError}>⬆ Please select a size to continue</p>}
                        </div>

                        <div className={styles.actionButtons}>
                            <button className={styles.addToCartBtn} onClick={handleAddToCart}>
                                <FiShoppingCart /> Add to Cart
                            </button>
                            <button className={styles.buyNowBtn} onClick={handleBuyNow}>
                                <FiZap /> Buy Now
                            </button>
                        </div>

                        <div className={styles.divider}></div>

                        <div className={styles.productDetailsBox}>
                            <h3>Product Details</h3>
                            <p className={styles.description}>{product.description || "Premium quality apparel from Saksham Fashion. Designed for comfort and styled for the modern trend."}</p>

                            <ul className={styles.featuresList}>
                                <li><FiCheck className={styles.checkIcon} /> 100% Original Products</li>
                                <li><FiCheck className={styles.checkIcon} /> Pay on delivery might be available</li>
                                <li><FiCheck className={styles.checkIcon} /> Easy 14 days returns and exchanges</li>
                                <li><FiCheck className={styles.checkIcon} /> Try & Buy might be available</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;