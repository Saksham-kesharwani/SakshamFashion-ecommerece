import React, { useState, useEffect } from 'react'
import styles from './AdminCategories.module.css'
import templateStyles from '../AdminPageTemplate.module.css'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge'
import Pagination from '../../../components/ui/Pagination/Pagination'

function AdminCategories() {
    // Mock data for categories
    const initialCategories = [
        { _id: '1', name: 'Shirts', description: 'Mens and Womens formal and casual shirts', productCount: 45, status: 'Active' },
        { _id: '2', name: 'Jeans', description: 'Denim wear for all ages', productCount: 32, status: 'Active' },
        { _id: '3', name: 'T-Shirts', description: 'Graphic and plain cotton tees', productCount: 78, status: 'Active' },
        { _id: '4', name: 'Jackets', description: 'Winter and autumn outerwear', productCount: 15, status: 'Inactive' },
        { _id: '5', name: 'Dresses', description: 'Fashionable dresses for women', productCount: 28, status: 'Active' },
        { _id: '6', name: 'Accessories', description: 'Belts, bags and wallets', productCount: 56, status: 'Active' },
    ];

    const [data, setData] = useState(initialCategories);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const [selectedCategories, setSelectedCategories] = useState([]);

    const filteredData = data.filter(category =>
        category.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            setData(prev => prev.filter(cat => cat._id !== id));
        }
    };

    return (
        <div className={templateStyles.adminPage}>
            <div className={styles.header}>
                <h1>Categories Management</h1>
                <button className={styles.addBtn} onClick={() => alert('Add Category Clicked')}>
                    + Add New Category
                </button>
            </div>

            <div className={styles.filters}>
                <div className={styles.searchBox}>
                    <input
                        type="text"
                        placeholder="Search categories..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
                {selectedCategories.length > 0 && (
                    <button className={styles.bulkDeleteBtn} onClick={() => alert('Bulk Delete Clicked')}>
                        Delete Selected ({selectedCategories.length})
                    </button>
                )}
            </div>

            <AdminTable
                data={currentItems}
                selectedRows={selectedCategories}
                onRowSelect={setSelectedCategories}
                columns={[
                    { 
                        header: 'Sr No.', 
                        render: (_, idx) => indexOfFirstItem + idx + 1 
                    },
                    { 
                        header: 'Category Name', 
                        className: styles.catName,
                        accessor: 'name' 
                    },
                    { 
                        header: 'Description', 
                        accessor: 'description',
                        className: styles.description
                    },
                    { 
                        header: 'Products', 
                        accessor: 'productCount' 
                    },
                    { 
                        header: 'Status', 
                        render: (row) => (
                            <StatusBadge 
                                status={row.status} 
                                type={row.status === 'Active' ? 'success' : 'danger'} 
                            />
                        )
                    },
                    { 
                        header: 'Actions', 
                        render: (row) => (
                            <div className={styles.actions}>
                                <button className={styles.editBtn} onClick={() => alert(`Edit ${row.name}`)}>Edit</button>
                                <button className={styles.deleteBtn} onClick={() => handleDelete(row._id)}>Delete</button>
                            </div>
                        ) 
                    }
                ]}
            />

            <Pagination 
                currentPage={currentPage}
                totalItems={filteredData.length}
                itemsPerPage={itemsPerPage}
                onPageChange={paginate}
            />
        </div>
    )
}

export default AdminCategories