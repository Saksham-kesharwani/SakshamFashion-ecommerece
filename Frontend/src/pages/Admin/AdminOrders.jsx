import React, { useState } from 'react'
import styles from './AdminPageTemplate.module.css'
import AdminTable from '../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../components/ui/StatusBadge/StatusBadge'

function AdminOrders() {
  const [filter, setFilter] = useState('All');
  
  // Mock Data
  const [orders, setOrders] = useState([
    { id: '#ORD-001', customer: 'John Doe', items: '2x T-Shirt, 1x Jeans', total: '₹2,599', date: '2023-10-25', status: 'Pending' },
    { id: '#ORD-002', customer: 'Jane Smith', items: '1x Sneakers', total: '₹3,499', date: '2023-10-24', status: 'Shipped' },
    { id: '#ORD-003', customer: 'Alice Johnson', items: '3x Socks', total: '₹599', date: '2023-10-23', status: 'Delivered' },
    { id: '#ORD-004', customer: 'Bob Brown', items: '1x Jacket', total: '₹4,150', date: '2023-10-22', status: 'Pending' },
    { id: '#ORD-005', customer: 'Charlie Davis', items: '1x Cap', total: '₹499', date: '2023-10-21', status: 'Cancelled' },
    { id: '#ORD-006', customer: 'Eve White', items: '2x T-Shirt', total: '₹1,598', date: '2023-10-20', status: 'Shipped' },
  ]);

  const filteredOrders = filter === 'All' ? orders : orders.filter(order => order.status === filter);

  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return { bg: '#fff3cd', text: '#856404' };
      case 'Shipped': return { bg: '#cce5ff', text: '#004085' };
      case 'Delivered': return { bg: '#d4edda', text: '#155724' };
      case 'Cancelled': return { bg: '#f8d7da', text: '#721c24' };
      default: return { bg: '#e2e3e5', text: '#383d41' };
    }
  };

  const tabs = ['All', 'Pending', 'Shipped', 'Delivered', 'Cancelled'];

  return (
    <div className={styles.adminPage}>
      <h1>Orders Management</h1>
      
      <div className={styles.content}>
        
        {/* Status Tabs */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                border: filter === tab ? '2px solid #667eea' : '1px solid #ddd',
                background: filter === tab ? '#ebf4ff' : 'white',
                color: filter === tab ? '#667eea' : '#555',
                cursor: 'pointer',
                fontWeight: filter === tab ? '600' : '400',
                transition: 'all 0.2s ease'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

                <AdminTable
                    data={filteredOrders}
                    emptyMessage="No orders found for this status."
                    columns={[
                        {
                            header: 'Order ID',
                            render: (row) => <span style={{ fontWeight: '500' }}>{row.id}</span>
                        },
                        {
                            header: 'Customer',
                            accessor: 'customer'
                        },
                        {
                            header: 'Items Summary',
                            render: (row) => (
                                <span style={{ maxWidth: '200px', display: 'inline-block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', verticalAlign: 'bottom' }}>
                                    {row.items}
                                </span>
                            )
                        },
                        {
                            header: 'Total',
                            accessor: 'total'
                        },
                        {
                            header: 'Date',
                            accessor: 'date'
                        },
                        {
                            header: 'Status',
                            render: (row) => <StatusBadge status={row.status} />
                        },
                        {
                            header: 'Actions',
                            render: () => (
                                <select
                                    style={{
                                        padding: '6px',
                                        borderRadius: '4px',
                                        border: '1px solid #ddd',
                                        fontSize: '12px',
                                        outline: 'none',
                                        cursor: 'pointer'
                                    }}
                                    defaultValue=""
                                >
                                    <option value="" disabled>Update Status</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Delivered">Delivered</option>
                                    <option value="Cancelled">Cancelled</option>
                                </select>
                            )
                        }
                    ]}
                />
      </div>
    </div>
  )
}

export default AdminOrders