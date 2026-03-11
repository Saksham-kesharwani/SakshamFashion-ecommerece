import React from 'react';
import styles from './AdminTable.module.css';

const AdminTable = ({ columns, data, onRowSelect, selectedRows = [], emptyMessage = "No data found." }) => {
    const isAllSelected = data.length > 0 && selectedRows.length === data.length;

    const handleSelectAll = (e) => {
        if (!onRowSelect) return;
        if (e.target.checked) {
            onRowSelect(data.map(item => item.id || item._id));
        } else {
            onRowSelect([]);
        }
    };

    const handleSelectRow = (id) => {
        if (!onRowSelect) return;
        if (selectedRows.includes(id)) {
            onRowSelect(selectedRows.filter(rowId => rowId !== id));
        } else {
            onRowSelect([...selectedRows, id]);
        }
    };

    return (
        <div className={styles.tableContainer}>
            <table className={styles.table}>
                <thead>
                    <tr>
                        {onRowSelect && (
                            <th className={styles.checkboxCol}>
                                <input 
                                    type="checkbox" 
                                    checked={isAllSelected}
                                    onChange={handleSelectAll}
                                />
                            </th>
                        )}
                        {columns.map((col, idx) => (
                            <th key={idx} style={{ width: col.width }}>{col.header}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.length === 0 ? (
                        <tr>
                            <td colSpan={columns.length + (onRowSelect ? 1 : 0)} className={styles.emptyState}>
                                {emptyMessage}
                            </td>
                        </tr>
                    ) : (
                        data.map((row, rowIndex) => {
                            const rowId = row.id || row._id;
                            return (
                                <tr key={rowId || rowIndex} className={selectedRows.includes(rowId) ? styles.selectedRow : ''}>
                                    {onRowSelect && (
                                        <td className={styles.checkboxCol}>
                                            <input 
                                                type="checkbox"
                                                checked={selectedRows.includes(rowId)}
                                                onChange={() => handleSelectRow(rowId)}
                                            />
                                        </td>
                                    )}
                                    {columns.map((col, colIndex) => (
                                        <td key={colIndex} className={col.className}>
                                            {col.render ? col.render(row, rowIndex) : row[col.accessor]}
                                        </td>
                                    ))}
                                </tr>
                            );
                        })
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default AdminTable;
