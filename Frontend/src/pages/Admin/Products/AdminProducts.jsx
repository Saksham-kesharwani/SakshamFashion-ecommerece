import React, { useState, useEffect, useRef } from 'react'
import styles from './AdminProducts.module.css'
import axiosClient from '../../../api/axiosClient'
import ProductForm from '../ProductForm/productForm'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge'
import Pagination from '../../../components/ui/Pagination/Pagination'

function AdminProducts() {
    const [data, setData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(10);
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null); // product being edited

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axiosClient.get('/products');
                setData(response.data);
                setFilteredData(response.data);
            } catch (error) {
                console.error('Error fetching data:', error);
            }
        };
        fetchData();
    }, [])

    useEffect(() => {
        let filtered = data;

        if (searchTerm) {
            filtered = filtered.filter(product =>
                product.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (selectedCategory !== 'all') {
            filtered = filtered.filter(product => product.category === selectedCategory);
        }

        setFilteredData(filtered);
        setCurrentPage(1);
    }, [searchTerm, selectedCategory, data]);

    const categories = [...new Set(data.map(product => product.category))];

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const handleSelectProduct = (productId) => {
        setSelectedProducts(prev =>
            prev.includes(productId)
                ? prev.filter(id => id !== productId)
                : [...prev, productId]
        );
    };

    const handleSelectAll = () => {
        if (selectedProducts.length === currentItems.length) {
            setSelectedProducts([]);
        } else {
            setSelectedProducts(currentItems.map(item => item._id));
        }
    };

    const handleDelete = async (productId) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await axiosClient.delete(`/products/${productId}`);
                setData(prev => prev.filter(product => product._id !== productId));
                setFilteredData(prev => prev.filter(product => product._id !== productId));
            } catch (error) {
                console.error('Error deleting product:', error);
            }
        }
    };

    const handleBulkDelete = async () => {
        if (selectedProducts.length === 0) return;
        if (window.confirm(`Are you sure you want to delete ${selectedProducts.length} products?`)) {
            try {
                await Promise.all(selectedProducts.map(id => axiosClient.delete(`/products/${id}`)));
                setData(prev => prev.filter(product => !selectedProducts.includes(product._id)));
                setFilteredData(prev => prev.filter(product => !selectedProducts.includes(product._id)));
                setSelectedProducts([]);
            } catch (error) {
                console.error('Error deleting products:', error);
            }
        }
    };

    const handleEdit = async (id) => {
        // find product in data and open form for editing
        const product = data.find(p => p._id === id);
        if (!product) return;
        setEditingProduct(product);
        setShowAddModal(true);
    }

    return (
        <div className={styles.adminPage}>
            <div className={styles.header}>
                <h1>Products Management</h1>
                <button className={styles.addBtn} onClick={() => { setEditingProduct(null); setShowAddModal(true); }}>
                    + Add New Product
                </button>
            </div>

            <div className={styles.filters}>
                <div className={styles.searchBox}>
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
                <div className={styles.categoryFilter}>
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className={styles.categorySelect}
                    >
                        <option value="all">All Categories</option>
                        {categories.map(category => (
                            <option key={category} value={category}>{category}</option>
                        ))}
                    </select>
                </div>
                {selectedProducts.length > 0 && (
                    <button className={styles.bulkDeleteBtn} onClick={handleBulkDelete}>
                        Delete Selected ({selectedProducts.length})
                    </button>
                )}
            </div>

            <AdminTable
                data={currentItems}
                selectedRows={selectedProducts}
                onRowSelect={setSelectedProducts}
                columns={[
                    {
                        header: 'Sr No.',
                        render: (_, idx) => indexOfFirstItem + idx + 1
                    },
                    {
                        header: 'Images',
                        render: (row) => (
                            <img className={styles.productImage} src={row.images[0]} alt={row.title} />
                        )
                    },
                    {
                        header: 'Product Name',
                        className: styles.productName,
                        accessor: 'title'
                    },
                    {
                        header: 'Category',
                        render: (row) => row.category || 'N/A'
                    },
                    {
                        header: 'Orig. Price',
                        render: (row) => `₹${row.originalPrice || 0}`
                    },
                    {
                        header: 'Discount',
                        render: (row) => `${row.discountPercent || 0}%`
                    },
                    {
                        header: 'Disc. Price',
                        render: (row) => `₹${row.discountedPrice || 0}`
                    },
                    {
                        header: 'Stock',
                        render: (row) => row.stock || 0
                    },
                    {
                        header: 'Status',
                        render: (row) => (
                            <StatusBadge
                                status={row.stock > 0 ? 'In Stock' : 'Out of Stock'}
                                type={row.stock > 0 ? 'success' : 'danger'}
                            />
                        )
                    },
                    {
                        header: 'Actions',
                        render: (row) => (
                            <div className={styles.actions}>
                                <button className={styles.editBtn} onClick={() => handleEdit(row._id)}>Edit</button>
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

            {showAddModal && (
                <ProductForm
                    products={data}
                    setShowAddModal={setShowAddModal}
                    setData={setData}
                    setFilteredData={setFilteredData}
                    productToEdit={editingProduct}
                    setProductToEdit={setEditingProduct}
                />
            )}
        </div>
    )
}

export default AdminProducts