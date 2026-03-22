import React, { useState } from 'react';
import axiosClient from '../../../api/axiosClient';
import { FiUpload, FiX, FiLoader } from 'react-icons/fi';
import styles from './Form.module.css';

export const ImageUploadInput = ({ items, label, onAdd, onRemove }) => {
    const [uploading, setUploading] = useState(false);

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Simple validation
        if (!file.type.startsWith('image/')) {
            alert('Please select an image file.');
            return;
        }

        const formData = new FormData();
        formData.append('image', file);

        try {
            setUploading(true);
            const res = await axiosClient.post('/upload', formData);
            onAdd(res.data.url);
        } catch (error) {
            console.error('Error uploading image:', error);
            alert('Failed to upload image. Please try again.');
        } finally {
            setUploading(false);
            e.target.value = ''; // Reset input
        }
    };

    const handleRemove = async (url) => {
        try {
            // Call DELETE /api/upload to remove from Cloudinary
            await axiosClient.delete('/upload', { data: { url } });
            onRemove(url);
        } catch (error) {
            console.error('Error deleting image:', error);
            // Even if delete fails on Cloudinary, we should remove from UI
            onRemove(url);
        }
    };

    return (
        <div className={styles.formGroup}>
            <label>{label}</label>
            <div className={styles.uploadContainer}>
                <label className={styles.uploadBox}>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        disabled={uploading}
                        className={styles.hiddenInput}
                    />
                    {uploading ? (
                        <div className={styles.uploadInfo}>
                            <FiLoader className={styles.spinner} />
                            <span>Uploading...</span>
                        </div>
                    ) : (
                        <div className={styles.uploadInfo}>
                            <FiUpload />
                            <span>Click to upload image</span>
                        </div>
                    )}
                </label>

                <div className={styles.imageGrid}>
                    {items.map((url, index) => (
                        <div key={index} className={styles.imagePreview}>
                            <img src={url} alt={`Product ${index}`} />
                            <button
                                type="button"
                                onClick={() => handleRemove(url)}
                                className={styles.removeImgBtn}
                                title="Remove Image"
                            >
                                <FiX />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
