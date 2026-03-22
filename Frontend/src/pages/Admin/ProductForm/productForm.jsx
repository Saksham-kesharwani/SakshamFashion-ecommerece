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

        material: '',
        sizes: [],
        colours: [],
        tags: [],
        images: [],
        sizeStock: [],
        stock: ''
    });

    // Track images uploaded during this modal session that aren't saved yet
    const [newlyUploadedImages, setNewlyUploadedImages] = useState([]);




    useEffect(() => {
        if (productToEdit) {
            setFormData({
                title: productToEdit.title || '',
                description: productToEdit.description || '',
                originalPrice: productToEdit.originalPrice || '',
                discountedPrice: productToEdit.discountedPrice || '',
                discountPercent: productToEdit.discountPercent || '',

                material: productToEdit.material || '',
                sizes: Array.isArray(productToEdit.sizes) ? productToEdit.sizes : [],
                colours: Array.isArray(productToEdit.colours) ? productToEdit.colours : [],
                tags: Array.isArray(productToEdit.tags) ? productToEdit.tags : [],
                images: Array.isArray(productToEdit.images) ? productToEdit.images : [],
                sizeStock: Array.isArray(productToEdit.sizeStock) ? productToEdit.sizeStock : [],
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

                material: '',
                sizes: [],
                colours: [],
                tags: [],
                images: [],
                sizeStock: [],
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
            sizes: [...prev.sizes, size],
            sizeStock: [...prev.sizeStock, { size, stock: 0 }]
        }));
    };

    const removeSize = (size) => {
        setFormData(prev => ({
            ...prev,
            sizes: prev.sizes.filter(s => s !== size),
            sizeStock: prev.sizeStock.filter(s => s.size !== size)
        }));
    };

    const handleSizeStockChange = (size, stock) => {
        setFormData(prev => ({
            ...prev,
            sizeStock: prev.sizeStock.map(item =>
                item.size === size ? { ...item, stock: parseInt(stock) || 0 } : item
            )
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

    const addTag = (tag) => {
        setFormData(prev => ({
            ...prev,
            tags: [...prev.tags, tag]
        }));
    };

    const removeTag = (tag) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.filter(t => t !== tag)
        }));
    };

    const addImage = (image) => {
        setFormData(prev => ({
            ...prev,
            images: [...prev.images, image]
        }));
        setNewlyUploadedImages(prev => [...prev, image]); // Track for cleanup
    };

    const removeImage = (image) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter(img => img !== image)
        }));
        setNewlyUploadedImages(prev => prev.filter(url => url !== image)); // Stop tracking if already deleted
    };

    const cleanupNewImages = async () => {
        if (newlyUploadedImages.length === 0) return;
        try {
            console.log("Cleaning up unsaved product images:", newlyUploadedImages);
            await Promise.all(newlyUploadedImages.map(url =>
                axiosClient.delete('/upload', { data: { url } })
            ));
        } catch (error) {
            console.error("Error during cancel cleanup:", error);
        } finally {
            setNewlyUploadedImages([]);
        }
    };

    const handleCancel = async () => {
        await cleanupNewImages();
        setShowAddModal(false);
        setProductToEdit(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { stock, ...productDataWithoutStock } = formData;
            const productData = {
                ...productDataWithoutStock,
                originalPrice: parseFloat(formData.originalPrice),
                discountedPrice: parseFloat(formData.discountedPrice),
                discountPercent: parseFloat(formData.discountPercent)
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

                material: '',
                sizes: [],
                colours: [],
                images: [],
                stock: ''
            });
            setNewlyUploadedImages([]); // SUCCESS: Clear tracking
            setShowAddModal(false);
            setProductToEdit(null);
        } catch (error) {
            console.error(productToEdit ? 'Error updating product:' : 'Error adding product:', error);
            if (error.response && error.response.data && error.response.data.errors) {
                console.log("Validation Details:", error.response.data.errors);
                const firstError = error.response.data.errors[0];
                toast.error(`${firstError.field}: ${firstError.message}`);
            } else {
                toast.error(productToEdit ? "Failed to update product" : "Failed to add product");
            }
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



                    <div className={styles.formGroup}>
                        <label>Stock per Size</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '10px', background: '#f8fafc', padding: '15px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                            {formData.sizeStock.length === 0 ? (
                                <p style={{ fontSize: '13px', color: '#64748b', gridColumn: '1/-1' }}>Add some sizes below to manage their stock.</p>
                            ) : (
                                formData.sizeStock.map((item, idx) => (
                                    <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <span style={{ fontSize: '12px', fontWeight: '600', color: '#475569' }}>Size: {item.size}</span>
                                        <input
                                            type="number"
                                            min="0"
                                            value={item.stock}
                                            onChange={(e) => handleSizeStockChange(item.size, e.target.value)}
                                            style={{ padding: '6px 10px', fontSize: '13px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                                        />
                                    </div>
                                ))
                            )}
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

                    <ArrayInput
                        label="Tags"
                        placeholder="Add tag (e.g., t-shirt, cargo pants)"
                        items={formData.tags}
                        onAdd={addTag}
                        onRemove={removeTag}
                    />

                    <ImageUploadInput
                        label="Images *"
                        items={formData.images}
                        onAdd={addImage}
                        onRemove={removeImage}
                    />

                    <div className={styles.formActions}>
                        <button type="submit" className={styles.submitBtn}>{productToEdit ? 'Update Product' : 'Add Product'}</button>
                        <button type="button" onClick={handleCancel} className={styles.cancelBtn}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ProductForm;