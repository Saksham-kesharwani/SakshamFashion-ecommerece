import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import axiosClient from '../../../api/axiosClient';
import ProductHomepageCard from '../../../components/home/ProductHomepageCard/ProductHomepageCard';
import { Helmet } from 'react-helmet-async';
import styles from './Search.module.css';
import { FiSearch, FiFilter, FiAlertCircle, FiChevronDown, FiX, FiCheck } from 'react-icons/fi';

const Search = () => {
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const query = queryParams.get('q') || '';


    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [sortBy, setSortBy] = useState('newest');
    const [priceRange, setPriceRange] = useState('all');
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [selectedMaterials, setSelectedMaterials] = useState([]);
    const [selectedColours, setSelectedColours] = useState([]);
    const [showMobileFilters, setShowMobileFilters] = useState(false);
    const [isSortOpen, setIsSortOpen] = useState(false);
    const sortRef = useRef(null);

    // Filter Options derived from results
    const [availableSizes, setAvailableSizes] = useState([]);
    const [availableMaterials, setAvailableMaterials] = useState([]);
    const [availableColours, setAvailableColours] = useState([]);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                setLoading(true);
                const res = await axiosClient.get(`/products?q=${query}`);
                setProducts(res.data);
                setFilteredProducts(res.data);

                // Extract dynamic filters
                const sizes = new Set();
                const materials = new Set();
                const colours = new Set();

                res.data.forEach(p => {
                    if (p.sizes) p.sizes.forEach(s => sizes.add(s));
                    if (p.material) materials.add(p.material);
                    if (p.colours) p.colours.forEach(c => colours.add(c));
                });

                setAvailableSizes(Array.from(sizes).sort());
                setAvailableMaterials(Array.from(materials).sort());
                setAvailableColours(Array.from(colours).sort());

                setError(null);
            } catch (err) {
                console.error("Error fetching search results:", err);
                setError("Failed to fetch search results. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchResults();
    }, [query]);

    // Apply Client-side Filtering and Sorting
    useEffect(() => {
        let result = [...products];

        // 1. Price Filtering
        if (priceRange !== 'all') {
            const [min, max] = priceRange.split('-').map(Number);
            result = result.filter(p => {
                const price = p.discountedPrice;
                if (max) return price >= min && price <= max;
                return price >= min;
            });
        }

        // 2. Size Filtering
        if (selectedSizes.length > 0) {
            result = result.filter(p => p.sizes && p.sizes.some(s => selectedSizes.includes(s)));
        }

        // 3. Material Filtering
        if (selectedMaterials.length > 0) {
            result = result.filter(p => selectedMaterials.includes(p.material));
        }

        // 4. Colour Filtering
        if (selectedColours.length > 0) {
            result = result.filter(p => p.colours && p.colours.some(c => selectedColours.includes(c)));
        }

        // 5. Sorting
        switch (sortBy) {
            case 'price-low':
                result.sort((a, b) => a.discountedPrice - b.discountedPrice);
                break;
            case 'price-high':
                result.sort((a, b) => b.discountedPrice - a.discountedPrice);
                break;
            case 'newest':
            default:
                result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
                break;
        }

        setFilteredProducts(result);
    }, [products, priceRange, sortBy]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (sortRef.current && !sortRef.current.contains(event.target)) {
                setIsSortOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const sortOptions = [
        { label: 'Newest Arrivals', value: 'newest' },
        { label: 'Price: Low to High', value: 'price-low' },
        { label: 'Price: High to Low', value: 'price-high' },
    ];

    const priceOptions = [
        { label: 'All Prices', value: 'all' },
        { label: 'Under ₹500', value: '0-500' },
        { label: '₹500 - ₹1,000', value: '500-1000' },
        { label: '₹1,000 - ₹2,000', value: '1000-2000' },
        { label: '₹2,000 & Above', value: '2000-100000' },
    ];

    return (
        <div className={styles.searchPage}>
            <Helmet>
                <title>{query ? `Search results for "${query}" | Saksham Fashion` : "Search Products | Saksham Fashion"}</title>
                <meta name="description" content={query ? `Find the best results for "${query}" at Saksham Fashion.` : "Search through our extensive catalog of premium fashion."} />
                <meta name="robots" content="noindex, follow" /> {/* Common practice for search pages to avoid duplicate content issues */}
            </Helmet>
            <div className={styles.container}>
                {/* Search Header */}
                <div className={styles.searchHeader}>
                    <div className={styles.headerTitle}>
                        <h1>
                            <FiSearch /> Results for "{query || 'All Products'}"
                        </h1>
                        <p className={styles.resultCount}>Showing {filteredProducts.length} items</p>
                    </div>

                    <div className={styles.headerActions}>
                        <button className={styles.filterPill} onClick={() => setShowMobileFilters(true)}>
                            <FiFilter /> Filters
                        </button>
                        <div className={styles.sortWrapper} ref={sortRef}>
                            <button
                                className={styles.sortToggle}
                                onClick={() => setIsSortOpen(!isSortOpen)}
                            >
                                <span className={styles.sortLabel}>Sort By:</span>
                                <span className={styles.currentSort}>
                                    {sortOptions.find(opt => opt.value === sortBy)?.label}
                                </span>
                                <FiChevronDown className={`${styles.sortIcon} ${isSortOpen ? styles.rotateIcon : ''}`} />
                            </button>

                            {isSortOpen && (
                                <div className={styles.sortDropdown}>
                                    {sortOptions.map(opt => (
                                        <div
                                            key={opt.value}
                                            className={`${styles.sortOption} ${sortBy === opt.value ? styles.activeOption : ''}`}
                                            onClick={() => {
                                                setSortBy(opt.value);
                                                setIsSortOpen(false);
                                            }}
                                        >
                                            {opt.label}
                                            {sortBy === opt.value && <FiCheck className={styles.checkIcon} />}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className={styles.mainLayout}>
                    {/* Sidebar Filters - Visible on Desktop */}
                    <aside className={styles.sidebar}>
                        {/* Price Filter */}
                        <div className={styles.filterSection}>
                            <h3>Price Bracket</h3>
                            <div className={styles.priceGrid}>
                                {priceOptions.map(opt => (
                                    <button
                                        key={opt.value}
                                        className={`${styles.filterButton} ${priceRange === opt.value ? styles.activeFilter : ''}`}
                                        onClick={() => setPriceRange(opt.value)}
                                    >
                                        {priceRange === opt.value && <FiCheck className={styles.checkIcon} />}
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Size Filter */}
                        {availableSizes.length > 0 && (
                            <div className={styles.filterSection}>
                                <h3>Sizes</h3>
                                <div className={styles.tagGrid}>
                                    {availableSizes.map(size => (
                                        <button
                                            key={size}
                                            className={`${styles.tagButton} ${selectedSizes.includes(size) ? styles.activeTag : ''}`}
                                            onClick={() => setSelectedSizes(prev =>
                                                prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
                                            )}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Material Filter */}
                        {availableMaterials.length > 0 && (
                            <div className={styles.filterSection}>
                                <h3>Material</h3>
                                <div className={styles.checkList}>
                                    {availableMaterials.map(mat => (
                                        <label key={mat} className={styles.checkItem}>
                                            <input
                                                type="checkbox"
                                                checked={selectedMaterials.includes(mat)}
                                                onChange={() => setSelectedMaterials(prev =>
                                                    prev.includes(mat) ? prev.filter(m => m !== mat) : [...prev, mat]
                                                )}
                                            />
                                            <span>{mat}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Colour Filter */}
                        {availableColours.length > 0 && (
                            <div className={styles.filterSection}>
                                <h3>Colours</h3>
                                <div className={styles.tagGrid}>
                                    {availableColours.map(col => (
                                        <button
                                            key={col}
                                            className={`${styles.tagButton} ${selectedColours.includes(col) ? styles.activeTag : ''}`}
                                            onClick={() => setSelectedColours(prev =>
                                                prev.includes(col) ? prev.filter(c => c !== col) : [...prev, col]
                                            )}
                                        >
                                            {col}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </aside>

                    {/* Results Content */}
                    <main className={styles.resultsArea}>
                        {loading ? (
                            <div className={styles.loadingContainer}>
                                <div className={styles.spinner}></div>
                                <p>Scouring the catalog for you...</p>
                            </div>
                        ) : error ? (
                            <div className={styles.errorContainer}>
                                <FiAlertCircle size={48} color="#ef4444" />
                                <h2>Access Denied</h2>
                                <p>{error}</p>
                            </div>
                        ) : filteredProducts.length === 0 ? (
                            <div className={styles.emptyContainer}>
                                <FiSearch size={64} color="#e2e8f0" />
                                <h2>No matches found</h2>
                                <p>We couldn't find a perfect match. Try relaxing your filters or searching another keyword!</p>
                                <button className={styles.clearBtn} onClick={() => setPriceRange('all')}>Clear All Filters</button>
                            </div>
                        ) : (
                            <div className={styles.resultsGrid}>
                                {filteredProducts.map(product => (
                                    <ProductHomepageCard
                                        key={product._id}
                                        product={product}
                                        images={product.images}
                                        title={product.title}
                                        discountedPrice={product.discountedPrice}
                                        originalPrice={product.originalPrice}
                                        discountPercent={product.discountPercent}
                                    />
                                ))}
                            </div>
                        )}
                    </main>
                </div>
            </div>

            {/* Mobile Filter Drawer */}
            {showMobileFilters && (
                <div className={styles.mobileDrawerOverlay}>
                    <div className={styles.mobileDrawer}>
                        <div className={styles.drawerHeader}>
                            <h3>Refine Results</h3>
                            <FiX onClick={() => setShowMobileFilters(false)} className={styles.closeIcon} />
                        </div>
                        <div className={styles.drawerBody}>
                            {/* Price Filter */}
                            <div className={styles.drawerSection}>
                                <h4>Price</h4>
                                {priceOptions.map(opt => (
                                    <label key={opt.value} className={styles.radioLabel}>
                                        <input
                                            type="radio"
                                            name="price"
                                            checked={priceRange === opt.value}
                                            onChange={() => setPriceRange(opt.value)}
                                        />
                                        <span>{opt.label}</span>
                                    </label>
                                ))}
                            </div>

                            {/* Size Filter */}
                            {availableSizes.length > 0 && (
                                <div className={styles.drawerSection}>
                                    <h4>Sizes</h4>
                                    <div className={styles.tagGrid}>
                                        {availableSizes.map(size => (
                                            <button
                                                key={size}
                                                className={`${styles.tagButton} ${selectedSizes.includes(size) ? styles.activeTag : ''}`}
                                                onClick={() => setSelectedSizes(prev =>
                                                    prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
                                                )}
                                            >
                                                {size}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Material Filter */}
                            {availableMaterials.length > 0 && (
                                <div className={styles.drawerSection}>
                                    <h4>Material</h4>
                                    <div className={styles.checkList}>
                                        {availableMaterials.map(mat => (
                                            <label key={mat} className={styles.checkItem}>
                                                <input
                                                    type="checkbox"
                                                    checked={selectedMaterials.includes(mat)}
                                                    onChange={() => setSelectedMaterials(prev =>
                                                        prev.includes(mat) ? prev.filter(m => m !== mat) : [...prev, mat]
                                                    )}
                                                />
                                                <span>{mat}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Colour Filter */}
                            {availableColours.length > 0 && (
                                <div className={styles.drawerSection}>
                                    <h4>Colours</h4>
                                    <div className={styles.tagGrid}>
                                        {availableColours.map(col => (
                                            <button
                                                key={col}
                                                className={`${styles.tagButton} ${selectedColours.includes(col) ? styles.activeTag : ''}`}
                                                onClick={() => setSelectedColours(prev =>
                                                    prev.includes(col) ? prev.filter(c => c !== col) : [...prev, col]
                                                )}
                                            >
                                                {col}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className={styles.drawerFooter}>
                            <button className={styles.applyBtn} onClick={() => setShowMobileFilters(false)}>Show {filteredProducts.length} Results</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Search;
