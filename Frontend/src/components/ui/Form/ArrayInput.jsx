import React, { useState } from 'react';
import styles from './Form.module.css';

export const ArrayInput = ({ items, label, placeholder, onAdd, onRemove }) => {
    const [inputValue, setInputValue] = useState('');

    const handleAdd = () => {
        if (inputValue.trim() && !items.includes(inputValue.trim())) {
            onAdd(inputValue.trim());
            setInputValue('');
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAdd();
        }
    };

    return (
        <div className={styles.formGroup}>
            <label>{label} *</label>
            <div className={styles.arrayInputContainer}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={placeholder}
                    onKeyPress={handleKeyPress}
                />
                <button type="button" onClick={handleAdd} className={styles.addBtnSmall}>
                    Add
                </button>
            </div>
            <div className={styles.arrayItemsList}>
                {items.map(item => (
                    <span key={item} className={styles.itemTag}>
                        {item.length > 30 ? item.substring(0, 30) + '...' : item}
                        <button type="button" onClick={() => onRemove(item)}>×</button>
                    </span>
                ))}
            </div>
        </div>
    );
};
