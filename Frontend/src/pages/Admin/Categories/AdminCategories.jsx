import React, { useState, useEffect } from 'react'
import styles from './AdminCategories.module.css'
import templateStyles from '../AdminPageTemplate.module.css'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge'
import Pagination from '../../../components/ui/Pagination/Pagination'
import axios from 'axios'

function AdminCategories() {
    const [data, setData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);

    const filteredData = [];

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this category?')) {
            setData(prev => prev.filter(cat => cat._id !== id));
            axios.delete(`/api/categories/${id}`);
        }
    };

    const renderAddCategoryModal = () => {
        return (
            <form onSubmit={handleAddCategory}>
                <input type="text" placeholder="Category Name" />
                <input type="text" placeholder="Category Description" />
                <button type="submit">Add Category</button>
            </form>
        )
    }

    const handleAddCategory = (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const description = e.target.description.value;
        const newCategory = { name, description };
        setData(prev => [...prev, newCategory]);
        setShowAddCategoryModal(false);
    };

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get('/api/categories');
                setData(response.data);
            } catch (error) {
                console.error('Error fetching categories:', error);
            }
        };
        console.log(data);
        fetchCategories();
    }, []);

    return (
        <div className={templateStyles.adminPage}>
            <div className={styles.header}>
                <h1>Categories Management</h1>
                <button className={styles.addBtn} onClick={() => setShowAddCategoryModal(true)}>
                    + Add New Category
                </button>
            </div>

            {showAddCategoryModal && renderAddCategoryModal()}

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