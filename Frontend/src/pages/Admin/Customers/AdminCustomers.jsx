import React, { useState, useEffect } from 'react'
import styles from '../AdminPageTemplate.module.css'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge'
import axiosClient from '../../../api/axiosClient'
import { toast } from 'react-toastify'
import { FiTrash2, FiEye, FiUserX, FiUserCheck } from 'react-icons/fi'

function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get('/auth/admin/customers');
      setCustomers(res.data);
    } catch (error) {
      toast.error("Failed to fetch customers");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (customer) => {
    try {
      await axiosClient.put(`/auth/admin/customers/${customer._id}/status`);
      toast.success(`User ${customer.status === 'Active' ? 'Blocked' : 'Unblocked'} successfully`);
      fetchCustomers();
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer? This action cannot be undone.")) return;
    try {
      await axiosClient.delete(`/auth/admin/customers/${id}`);
      toast.success("Customer deleted successfully");
      fetchCustomers();
    } catch (error) {
      toast.error("Failed to delete customer");
    }
  };

  const filteredCustomers = customers.filter(customer => 
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.toString().includes(searchTerm)
  );

  return (
    <div className={styles.adminPage}>
      <h1>Customers Management</h1>
      
      <div className={styles.content}>
        <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search by name, email or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 16px',
              maxWidth: '400px',
              borderRadius: '6px',
              border: '1px solid #ddd',
              fontSize: '14px',
              outline: 'none'
            }}
          />
          <div style={{ fontSize: '14px', color: '#666' }}>
            Total Customers: <strong>{customers.length}</strong>
          </div>
        </div>

        {loading ? (
            <p>Loading customers...</p>
        ) : (
            <AdminTable
                data={filteredCustomers}
                emptyMessage="No customers found."
                columns={[
                    {
                        header: 'Sr No.',
                        render: (_, idx) => idx + 1
                    },
                    {
                        header: 'Customer Details',
                        render: (row) => (
                            <div>
                                <div style={{ fontWeight: '600' }}>{row.name}</div>
                                <div style={{ fontSize: '12px', color: '#666' }}>ID: {row._id}</div>
                            </div>
                        )
                    },
                    {
                        header: 'Contact Info',
                        render: (row) => (
                            <div>
                                <div style={{ fontSize: '13px' }}>{row.email}</div>
                                <div style={{ fontSize: '13px', color: '#666' }}>{row.phone}</div>
                            </div>
                        )
                    },
                    {
                        header: 'Joined On',
                        render: (row) => (
                            <div style={{ fontSize: '13px' }}>
                                {row.createdAt ? new Date(row.createdAt).toLocaleDateString() : 'N/A'}
                            </div>
                        )
                    },
                    {
                        header: 'Status',
                        render: (row) => <StatusBadge status={row.status || 'Active'} />
                    },
                    {
                        header: 'Actions',
                        render: (row) => (
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button 
                                    title={row.status === 'Inactive' ? 'Unblock User' : 'Block User'}
                                    onClick={() => handleToggleStatus(row)}
                                    style={{ 
                                        color: row.status === 'Inactive' ? '#059669' : '#d97706', 
                                        padding: '6px', cursor: 'pointer', 
                                        border: `1px solid ${row.status === 'Inactive' ? '#a7f3d0' : '#fde68a'}`, 
                                        borderRadius: '4px', 
                                        background: row.status === 'Inactive' ? '#ecfdf5' : '#fffbeb',
                                        display: 'flex' 
                                    }}
                                >
                                    {row.status === 'Inactive' ? <FiUserCheck size={14} /> : <FiUserX size={14} />}
                                </button>
                                <button 
                                    title="Delete Customer"
                                    onClick={() => handleDelete(row._id)}
                                    style={{ color: '#dc2626', padding: '6px', cursor: 'pointer', border: '1px solid #fecaca', borderRadius: '4px', background: '#fef2f2', display: 'flex' }}
                                >
                                    <FiTrash2 size={14} />
                                </button>
                            </div>
                        )
                    }
                ]}
            />
        )}
      </div>
    </div>
  )
}

export default AdminCustomers