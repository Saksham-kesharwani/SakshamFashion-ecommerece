import React, { useState } from 'react'
import styles from '../AdminPageTemplate.module.css'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge'

function AdminCustomers() {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock Data
  const [customers, setCustomers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+91 9876543210', orders: 12, status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+91 8765432109', orders: 5, status: 'Active' },
    { id: 3, name: 'Alice Johnson', email: 'alice@example.com', phone: '+91 7654321098', orders: 1, status: 'Inactive' },
    { id: 4, name: 'Bob Brown', email: 'bob@example.com', phone: '+91 6543210987', orders: 8, status: 'Active' },
    { id: 5, name: 'Charlie Davis', email: 'charlie@example.com', phone: '+91 5432109876', orders: 0, status: 'Inactive' },
  ]);

  const filteredCustomers = customers.filter(customer => 
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    customer.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className={styles.adminPage}>
      <h1>Customers Management</h1>
      
      <div className={styles.content}>
        <div style={{ marginBottom: '20px' }}>
          <input
            type="text"
            placeholder="Search customers by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: 'calc(100% - 32px)',
              padding: '10px 16px',
              maxWidth: '400px',
              borderRadius: '6px',
              border: '1px solid #ddd',
              fontSize: '14px'
            }}
          />
        </div>

                <AdminTable
                    data={filteredCustomers}
                    emptyMessage="No customers found."
                    columns={[
                        {
                            header: 'Sr No.',
                            render: (_, idx) => idx + 1
                        },
                        {
                            header: 'Name',
                            render: (row) => <span style={{ fontWeight: '500' }}>{row.name}</span>
                        },
                        {
                            header: 'Email',
                            accessor: 'email'
                        },
                        {
                            header: 'Phone',
                            accessor: 'phone'
                        },
                        {
                            header: 'Total Orders',
                            accessor: 'orders'
                        },
                        {
                            header: 'Status',
                            render: (row) => <StatusBadge status={row.status} />
                        },
                        {
                            header: 'Actions',
                            render: () => (
                                <>
                                    <button style={{ marginRight: '8px', padding: '4px 8px', cursor: 'pointer', border: '1px solid #ddd', borderRadius: '4px', background: '#fff' }}>View</button>
                                    <button style={{ color: '#dc2626', padding: '4px 8px', cursor: 'pointer', border: '1px solid #fecaca', borderRadius: '4px', background: '#fef2f2' }}>Block</button>
                                </>
                            )
                        }
                    ]}
                />
      </div>
    </div>
  )
}

export default AdminCustomers