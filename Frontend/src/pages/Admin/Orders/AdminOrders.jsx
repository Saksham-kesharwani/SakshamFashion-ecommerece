import React, { useState, useEffect } from 'react'
import styles from '../AdminPageTemplate.module.css'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge'
import axiosClient from '../../../api/axiosClient'
import { toast } from 'react-toastify'

function AdminOrders() {
  const [filter, setFilter] = useState('All');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axiosClient.get('/orders/all');
        setOrders(res.data);
      } catch (error) { 
        console.error("Error fetching admin orders:", error);
        toast.error("Failed to load orders");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const res = await axiosClient.put(`/orders/${orderId}/status`, { status: newStatus });
      toast.success(`Order ${res.data.id} marked as ${newStatus}`);
      setOrders(prev => prev.map(o => o._id === orderId ? res.data : o));
    } catch (error) {
      console.error("Error updating order status", error);
      toast.error(error.response?.data?.message || "Failed to update status");
    }
  };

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
                            accessor: 'customerName'
                        },
                        {
                            header: 'Items Summary',
                            render: (row) => {
                                const summary = row.items.map(i => `${i.quantity}x ${i.title}`).join(', ');
                                return (
                                <span style={{ maxWidth: '200px', display: 'inline-block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', verticalAlign: 'bottom' }} title={summary}>
                                    {summary}
                                </span>
                                )
                            }
                        },
                        {
                            header: 'Total',
                            render: (row) => `₹${row.total}`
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
                            render: (row) => (
                                <select
                                    style={{
                                        padding: '6px',
                                        borderRadius: '4px',
                                        border: '1px solid #ddd',
                                        fontSize: '12px',
                                        outline: 'none',
                                        cursor: 'pointer'
                                    }}
                                    value={row.status}
                                    onChange={(e) => handleStatusChange(row._id, e.target.value)}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="Processing">Processing</option>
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