import styles from "../Products/AdminProducts.module.css"
import React, { useState, useEffect } from 'react'
import axiosClient from "../../../api/axiosClient";
import { ArrayInput } from '../../../components/ui/Form/ArrayInput';
import { ImageUploadInput } from '../../../components/ui/Form/ImageUploadInput';

function ProductForm({ products, setShowAddModal, setData, setFilteredData, productToEdit, setProductToEdit }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        originalPrice: '',
        discountedPrice: '',
        discountPercent: '',
        category: '',
        material: '',
        sizes: [],
        colours: [],
        images: [],
        collection: '',
        stock: ''
    });

    const categories = [...new Set(products.map(product => product.category))];
    const [collections, setCollections] = useState([]);

    useEffect(() => {
        const fetchCollections = async () => {
            try {
                const res = await axiosClient.get('/collections');
                setCollections(res.data);
            } catch (err) {
                console.error("Error fetching collections:", err);
            }
        };
        fetchCollections();
    }, []);

    useEffect(() => {
        if (productToEdit) {
            setFormData({
                title: productToEdit.title || '',
                description: productToEdit.description || '',
                originalPrice: productToEdit.originalPrice || '',
                discountedPrice: productToEdit.discountedPrice || '',
                discountPercent: productToEdit.discountPercent || '',
                category: productToEdit.category || '',
                material: productToEdit.material || '',
                sizes: Array.isArray(productToEdit.sizes) ? productToEdit.sizes : [],
                colours: Array.isArray(productToEdit.colours) ? productToEdit.colours : [],
                images: Array.isArray(productToEdit.images) ? productToEdit.images : [],
                collection: productToEdit.collection || '',
                stock: productToEdit.stock || ''
            });
        } else {
            // reset when adding new
            setFormData({
                title: '',
                description: '',
                originalPrice: '',
                discountedPrice: '',
                discountPercent: '',
                category: '',
                material: '',
                sizes: [],
                colours: [],
                images: [],
                collection: '',
                stock: ''
            });
        }
    }, [productToEdit]);

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        let newFormData = { ...formData, [name]: value };

        // Auto-calculations for pricing
        if (name === 'originalPrice' || name === 'discountPercent') {
            const original = parseFloat(name === 'originalPrice' ? value : formData.originalPrice);
            const percent = parseFloat(name === 'discountPercent' ? value : formData.discountPercent);

            if (!isNaN(original) && !isNaN(percent)) {
                newFormData.discountedPrice = Math.round(original * (1 - percent / 100));
            }
        } else if (name === 'discountedPrice') {
            const original = parseFloat(formData.originalPrice);
            const discounted = parseFloat(value);

            if (!isNaN(original) && !isNaN(discounted) && original !== 0) {
                newFormData.discountPercent = Math.round(((original - discounted) / original) * 100);
            }
        }

        setFormData(newFormData);
    };

    const addSize = (size) => {
        setFormData(prev => ({
            ...prev,
            sizes: [...prev.sizes, size]
        }));
    };

    const removeSize = (size) => {
        setFormData(prev => ({
            ...prev,
            sizes: prev.sizes.filter(s => s !== size)
        }));
    };

    const addColour = (colour) => {
        setFormData(prev => ({
            ...prev,
            colours: [...prev.colours, colour]
        }));
    };

    const removeColour = (colour) => {
        setFormData(prev => ({
            ...prev,
            colours: prev.colours.filter(c => c !== colour)
        }));
    };

    const addImage = (image) => {
        setFormData(prev => ({
            ...prev,
            images: [...prev.images, image]
        }));
    };

    const removeImage = (image) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter(img => img !== image)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const productData = {
                ...formData,
                originalPrice: parseFloat(formData.originalPrice),
                discountedPrice: parseFloat(formData.discountedPrice),
                discountPercent: parseFloat(formData.discountPercent),
                stock: parseInt(formData.stock)
            };

            if (productToEdit) {
                // update existing
                const response = await axiosClient.put(`/products/${productToEdit._id}`, productData);
                const updated = response.data;
                // replace in lists
                setData(prev => prev.map(p => p._id === updated._id ? updated : p));
                setFilteredData(prev => prev.map(p => p._id === updated._id ? updated : p));
            } else {
                const response = await axiosClient.post('/products/addNew', productData);
                setData(prev => [...prev, response.data]);
                setFilteredData(prev => [...prev, response.data]);
            }

            // reset form and close
            setFormData({
                title: '',
                description: '',
                originalPrice: '',
                discountedPrice: '',
                discountPercent: '',
                category: '',
                material: '',
                sizes: [],
                colours: [],
                images: [],
                collection: '',
                stock: ''
            });
            setShowAddModal(false);
            setProductToEdit(null);
        } catch (error) {
            console.error(productToEdit ? 'Error updating product:' : 'Error adding product:', error);
        }
    };

    return (
        <div className={styles.modal}>
            <div className={styles.modalContent}>
                <h2>{productToEdit ? 'Edit Product' : 'Add New Product'}</h2>
                <form onSubmit={handleSubmit} className={styles.productForm}>
                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label>Title *</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleFormChange}
                                required
                                placeholder="Product title"
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Original Price *</label>
                            <input
                                type="number"
                                name="originalPrice"
                                value={formData.originalPrice}
                                onChange={handleFormChange}
                                required
                                min="0"
                                step="0.01"
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label>Discount Percentage (%) *</label>
                            <input
                                type="number"
                                name="discountPercent"
                                value={formData.discountPercent}
                                onChange={handleFormChange}
                                required
                                min="0"
                                max="100"
                                placeholder="0"
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Discounted Price *</label>
                            <input
                                type="number"
                                name="discountedPrice"
                                value={formData.discountedPrice}
                                onChange={handleFormChange}
                                required
                                min="0"
                                step="0.01"
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    <div className={styles.formGroup}>
                        <label>Description *</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleFormChange}
                            required
                            placeholder="Product description"
                            rows="3"
                        />
                    </div>

                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label>Category *</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleFormChange}
                                required
                            >
                                <option value="">Select category</option>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                                <option value="T-Shirts">T-Shirts</option>
                                <option value="Jeans">Jeans</option>
                                <option value="Shirts">Shirts</option>
                                <option value="Trowsers">Trowsers</option>
                            </select>
                        </div>
                        <div className={styles.formGroup}>
                            <label>Material *</label>
                            <input
                                type="text"
                                name="material"
                                value={formData.material}
                                onChange={handleFormChange}
                                required
                                placeholder="e.g., Cotton, Polyester"
                            />
                        </div>
                    </div>

                    <div className={styles.formRow}>
                        <div className={styles.formGroup}>
                            <label>Stock *</label>
                            <input
                                type="number"
                                name="stock"
                                value={formData.stock}
                                onChange={handleFormChange}
                                required
                                min="0"
                                placeholder="0"
                            />
                        </div>
                        <div className={styles.formGroup}>
                            <label>Collection</label>
                            <select
                                name="collection"
                                value={formData.collection}
                                onChange={handleFormChange}
                            >
                                <option value="">Select Collection (Optional)</option>
                                {collections.map(col => (
                                    <option key={col._id} value={col._id}>{col.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <ArrayInput
                        label="Sizes"
                        placeholder="Add size (e.g., S, M, L)"
                        items={formData.sizes}
                        onAdd={addSize}
                        onRemove={removeSize}
                    />

                    <ArrayInput
                        label="Colours"
                        placeholder="Add colour (e.g., Red, Blue)"
                        items={formData.colours}
                        onAdd={addColour}
                        onRemove={removeColour}
                    />

                    <ImageUploadInput
                        label="Images *"
                        items={formData.images}
                        onAdd={addImage}
                        onRemove={removeImage}
                    />

                    <div className={styles.formActions}>
                        <button type="submit" className={styles.submitBtn}>{productToEdit ? 'Update Product' : 'Add Product'}</button>
                        <button type="button" onClick={() => { setShowAddModal(false); setProductToEdit(null); }} className={styles.cancelBtn}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ProductForm;