import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './ProductDetails.module.css';
import axiosClient from '../../api/axiosClient';
import { useCart } from '../../Context/CartContext';
import { toast } from 'react-toastify';
import { FaShoppingCart, FaBolt, FaArrowLeft, FaCheck } from 'react-icons/fa';

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState('');
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await axiosClient.get(`/products/${id}`);
                setProduct(res.data);
                if (res.data.images && res.data.images.length > 0) {
                    setSelectedImage(0);
                }
            } catch (error) {
                console.error("Error fetching product:", error);
                toast.error("Product not found");
                navigate('/products');
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id, navigate]);

    const handleAddToCart = () => {
        if (!selectedSize) {
            toast.warn("Please select a size before adding to cart");
            return;
        }
        addToCart(product, selectedSize, 1);
    };

    const handleBuyNow = () => {
        if (!selectedSize) {
            toast.warn("Please select a size before proceeding");
            return;
        }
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
                    <FaArrowLeft /> Back
                </button>

                <div className={styles.productLayout}>
                    {/* Image Gallery */}
                    <div className={styles.gallerySection}>
                        <div className={styles.ImageWrapper}>
                            {product.images && product.images.length > 0 ? (
                                <>
                                    <img src={product.images[selectedImage]} alt={product.title} className={styles.mainImage} />
                                    <img src={product.images[selectedImage]} alt={product.title} className={styles.mainImage} />
                                </>
                            ) : (
                                <div className={styles.noImage}>No Image Available</div>
                            )}
                            {product.images && product.images.length > 0 ? (
                                <>
                                    <img src={product.images[selectedImage]} alt={product.title} className={styles.mainImage} />
                                    <img src={product.images[selectedImage]} alt={product.title} className={styles.mainImage} />
                                </>
                            ) : (
                                <div className={styles.noImage}>No Image Available</div>
                            )}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className={styles.infoSection}>
                        <div className={styles.badge}>{product.category}</div>
                        <h1 className={styles.title}>{product.title}</h1>
                        <div className={styles.priceRow}>
                            <span className={styles.price}>₹{product.price}</span>
                            <span className={styles.mrp}>₹{Math.round(product.price * 1.5)}</span>
                            <span className={styles.discount}>(33% OFF)</span>
                        </div>
                        <p className={styles.taxInfo}>inclusive of all taxes</p>

                        <div className={styles.divider}></div>

                        <div className={styles.sizeSection}>
                            <div className={styles.sizeHeader}>
                                <h3>Select Size</h3>
                                <button className={styles.sizeGuideBtn}>Size Guide</button>
                            </div>
                            <div className={styles.sizeOptions}>
                                {sizes.map(size => (
                                    <button
                                        key={size}
                                        className={`${styles.sizeBtn} ${selectedSize === size ? styles.selectedSize : ''}`}
                                        onClick={() => setSelectedSize(size)}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                            {!selectedSize && <p className={styles.sizeError}>Please select a size</p>}
                        </div>

                        <div className={styles.actionButtons}>
                            <button className={styles.addToCartBtn} onClick={handleAddToCart}>
                                <FaShoppingCart /> Add to Cart
                            </button>
                            <button className={styles.buyNowBtn} onClick={handleBuyNow}>
                                <FaBolt /> Buy Now
                            </button>
                        </div>

                        <div className={styles.divider}></div>

                        <div className={styles.productDetailsBox}>
                            <h3>Product Details</h3>
                            <p className={styles.description}>{product.description || "Premium quality apparel from Saksham Fashion. Designed for comfort and styled for the modern trend."}</p>

                            <ul className={styles.featuresList}>
                                <li><FaCheck className={styles.checkIcon} /> 100% Original Products</li>
                                <li><FaCheck className={styles.checkIcon} /> Pay on delivery might be available</li>
                                <li><FaCheck className={styles.checkIcon} /> Easy 14 days returns and exchanges</li>
                                <li><FaCheck className={styles.checkIcon} /> Try & Buy might be available</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;
