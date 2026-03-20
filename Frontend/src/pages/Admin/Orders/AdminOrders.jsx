import React, { useState, useEffect } from 'react'
import styles from '../AdminPageTemplate.module.css'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge'
import axiosClient from '../../../api/axiosClient'
import { toast } from 'react-toastify'
import { FiClock, FiX, FiCheckCircle, FiPlus } from 'react-icons/fi'

function AdminOrders() {
  const [filter, setFilter] = useState('All');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Timeline Modal State
  const [showTimelineModal, setShowTimelineModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [timelineStatus, setTimelineStatus] = useState('');
  const [timelineMessage, setTimelineMessage] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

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

  const handleAddTimelineUpdate = async (e) => {
    e.preventDefault();
    if (!timelineStatus) return toast.error("Status title is required");

    try {
      setIsUpdating(true);
      const res = await axiosClient.post(`/orders/${selectedOrder._id}/update`, {
        status: timelineStatus,
        message: timelineMessage
      });
      
      toast.success("Timeline updated successfully");
      setOrders(prev => prev.map(o => o._id === selectedOrder._id ? res.data : o));
      setSelectedOrder(res.data);
      setTimelineStatus('');
      setTimelineMessage('');
    } catch (error) {
      console.error("Error adding timeline update", error);
      toast.error("Failed to add update");
    } finally {
      setIsUpdating(false);
    }
  };

  const openTimelineModal = (order) => {
    setSelectedOrder(order);
    setShowTimelineModal(true);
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
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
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
                                    <button 
                                        onClick={() => openTimelineModal(row)}
                                        style={{
                                            padding: '6px 10px',
                                            borderRadius: '4px',
                                            border: '1px solid #667eea',
                                            background: '#ebf4ff',
                                            color: '#667eea',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '4px'
                                        }}
                                    >
                                        <FiClock /> Timeline
                                    </button>
                                </div>
                            )
                        }
                    ]}
                />
      </div>

      {/* Timeline Management Modal */}
      {showTimelineModal && selectedOrder && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000,
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            backgroundColor: 'white', borderRadius: '16px', width: '600px', maxWidth: '95%',
            maxHeight: '90vh', overflow: 'hidden', display: 'flex', flexDirection: 'column',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
          }}>
            {/* Modal Header */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: '20px' }}>Order Timeline</h2>
                <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#64748b' }}>Manage milestones for {selectedOrder.id}</p>
              </div>
              <FiX onClick={() => setShowTimelineModal(false)} style={{ cursor: 'pointer', fontSize: '24px', color: '#64748b' }} />
            </div>

            {/* Modal Body */}
            <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
              
              {/* Existing Updates */}
              <div style={{ marginBottom: '32px' }}>
                <h3 style={{ fontSize: '16px', marginBottom: '16px', color: '#0f172a' }}>Current Milestones</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {selectedOrder.statusUpdates && selectedOrder.statusUpdates.length > 0 ? (
                    selectedOrder.statusUpdates.map((update, idx) => (
                      <div key={idx} style={{ display: 'flex', gap: '16px', position: 'relative' }}>
                        <div style={{ flexShrink: 0, width: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#10b981', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', zIndex: 1 }}>
                            <FiCheckCircle />
                          </div>
                          {idx !== selectedOrder.statusUpdates.length - 1 && (
                            <div style={{ width: '2px', flex: 1, background: '#e2e8f0', margin: '4px 0' }}></div>
                          )}
                        </div>
                        <div style={{ paddingBottom: '16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '600' }}>{update.status}</h4>
                            <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                              {new Date(update.timestamp).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                            </span>
                          </div>
                          <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#64748b' }}>{update.message}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p style={{ textAlign: 'center', color: '#94a3b8', fontStyle: 'italic', margin: '20px 0' }}>No timeline updates yet.</p>
                  )}
                </div>
              </div>

              {/* Add New Update Form */}
              <div style={{ padding: '20px', background: '#f8fafc', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
                <h3 style={{ fontSize: '15px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <FiPlus strokeWidth={3} /> Add New Milestone
                </h3>
                <form onSubmit={handleAddTimelineUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Status Title</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Reached Local Warehouse" 
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}
                      value={timelineStatus}
                      onChange={(e) => setTimelineStatus(e.target.value)}
                      required
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px', color: '#475569' }}>Message Details</label>
                    <textarea 
                      placeholder="e.g. Package has arrived at the city hub and is waiting for dispatch." 
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', minHeight: '80px', resize: 'vertical' }}
                      value={timelineMessage}
                      onChange={(e) => setTimelineMessage(e.target.value)}
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={isUpdating}
                    style={{ 
                      padding: '12px', borderRadius: '8px', border: 'none', background: '#667eea', color: 'white', 
                      fontWeight: '600', cursor: isUpdating ? 'not-allowed' : 'pointer', opacity: isUpdating ? 0.7 : 1,
                      transition: 'all 0.2s'
                    }}
                  >
                    {isUpdating ? 'Adding Update...' : 'Post Milestone'}
                  </button>
                </form>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminOrders