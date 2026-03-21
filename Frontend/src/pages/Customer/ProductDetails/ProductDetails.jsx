import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styles from './ProductDetails.module.css';
import axiosClient from '../../../api/axiosClient';
import { useCart } from '../../../hooks/useCart';
import { toast } from 'react-toastify';
import { FiShoppingCart, FiZap, FiArrowLeft, FiCheck, FiShare2, FiCopy } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import ProductHomepageCard from '../../../components/home/ProductHomepageCard/ProductHomepageCard';

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [similarProducts, setSimilarProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [zoomPosition, setZoomPosition] = useState({ x: 50, y: 50 });
    const [showSizePrompt, setShowSizePrompt] = useState(false);
    const sizeSectionRef = useRef(null);
    const imageWrapperRef = useRef(null);
    const similarScrollRef = useRef(null);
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
            setLoading(true);
            try {
                const res = await axiosClient.get(`/products/${id}`);
                setProduct(res.data);
                setSelectedImageIndex(0); // Reset index when product changes
                setSelectedSize(''); // Reset size when product changes

                // Fetch similar products
                if (res.data.category) {
                    const similarRes = await axiosClient.get(`/products?category=${res.data.category}`);
                    // Filter out current product and increase limit to 20
                    const filtered = similarRes.data
                        .filter(p => p._id !== id)
                        .slice(0, 20);
                    setSimilarProducts(filtered);
                }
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

    const scrollSimilar = (direction) => {
        if (similarScrollRef.current) {
            const scrollAmount = 300;
            similarScrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    const handleShare = async () => {
        const shareData = {
            title: product.title,
            text: product.description || `Check out this ${product.title} on Saksham Fashion!`,
            url: window.location.href,
        };

        if (navigator.share) {
            try {
                await navigator.share(shareData);
            } catch (err) {
                console.log('Error sharing:', err);
            }
        } else {
            // Fallback: Copy to clipboard
            try {
                if (navigator.clipboard) {
                    await navigator.clipboard.writeText(window.location.href);
                    toast.success('Link copied to clipboard!');
                } else {
                    throw new Error('Clipboard API unavailable');
                }
            } catch (err) {
                // Secondary Fallback if Clipboard API fails (common in non-secure contexts)
                try {
                    const textArea = document.createElement("textarea");
                    textArea.value = window.location.href;
                    document.body.appendChild(textArea);
                    textArea.select();
                    document.execCommand("copy");
                    document.body.removeChild(textArea);
                    toast.success('Link copied to clipboard!');
                } catch (secondaryErr) {
                    toast.error('Failed to copy link');
                }
            }
        }
    };

    if (loading) {
        return <div className={styles.loadingContainer}>Loading product details...</div>;
    }

    if (!product) return null;

    const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

    return (
        <div className={styles.detailsPage}>
            <Helmet>
                <title>{`${product.title} | Saksham Fashion`}</title>
                <meta name="description" content={product.description || `Buy ${product.title} at the best price on Saksham Fashion.`} />

                {/* Open Graph / Facebook */}
                <meta property="og:type" content="product" />
                <meta property="og:url" content={window.location.href} />
                <meta property="og:title" content={`${product.title} | Saksham Fashion`} />
                <meta property="og:description" content={product.description || `Check out this ${product.title} on Saksham Fashion!`} />
                <meta property="og:image" content={product.images?.[0] || ""} />

                {/* Twitter */}
                <meta property="twitter:card" content="summary_large_image" />
                <meta property="twitter:url" content={window.location.href} />
                <meta property="twitter:title" content={`${product.title} | Saksham Fashion`} />
                <meta property="twitter:description" content={product.description || `Check out this ${product.title} on Saksham Fashion!`} />
                <meta property="twitter:image" content={product.images?.[0] || ""} />
            </Helmet>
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
                        <div className={styles.titleRow}>
                            <h1 className={styles.title}>{product.title}</h1>
                            <button className={styles.shareBtnIcon} onClick={handleShare} title="Share this product">
                                <FiShare2 />
                            </button>
                        </div>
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

                {/* Similar Products Section */}
                {similarProducts.length > 0 && (
                    <div className={styles.similarProductsSection}>
                        <div className={styles.similarHeader}>
                            <h2 className={styles.sectionTitle}>Similar Products</h2>
                            <div className={styles.scrollButtons}>
                                <button className={styles.scrollBtn} onClick={() => scrollSimilar('left')} aria-label="Scroll left">
                                    <FiArrowLeft />
                                </button>
                                <button className={styles.scrollBtn} onClick={() => scrollSimilar('right')} aria-label="Scroll right">
                                    <FiArrowLeft style={{ transform: 'rotate(180deg)' }} />
                                </button>
                            </div>
                        </div>
                        <div className={styles.similarScrollContainer} ref={similarScrollRef}>
                            {similarProducts.map(p => (
                                <div key={p._id} className={styles.similarProductItem}>
                                    <ProductHomepageCard
                                        product={p}
                                        images={p.images}
                                        title={p.title}
                                        discountedPrice={p.discountedPrice}
                                        originalPrice={p.originalPrice}
                                        discountPercent={p.discountPercent}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ProductDetails;