import React, { useState, useEffect } from 'react'
import styles from '../AdminPageTemplate.module.css'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge'
import axiosClient from '../../../api/axiosClient'
import { toast } from 'react-toastify'
import { FiPlus, FiTrash2, FiEdit2, FiX } from 'react-icons/fi'
import { ImageUploadInput } from '../../../components/ui/Form/ImageUploadInput'

function AdminBanners() {
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    image: '',
    link: '/',
    active: true,
    order: 0
  });

  // Track images uploaded during this modal session that aren't saved yet
  const [newlyUploadedImages, setNewlyUploadedImages] = useState([]);

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      setLoading(true);
      const res = await axiosClient.get('/banners/all');
      setBanners(res.data);
    } catch (error) {
      toast.error("Failed to fetch banners");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (banner) => {
    setFormData({
      title: banner.title,
      subtitle: banner.subtitle || '',
      image: banner.image,
      link: banner.link || '/',
      active: banner.active,
      order: banner.order || 0
    });
    setEditId(banner._id);
    setIsEditing(true);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEditing) {
        await axiosClient.put(`/banners/${editId}`, formData);
        toast.success("Banner updated successfully!");
      } else {
        await axiosClient.post('/banners', formData);
        toast.success("Banner added successfully!");
      }
      setNewlyUploadedImages([]); // SUCCESS: Clear tracking so they aren't deleted
      setShowModal(false);
      resetForm();
      fetchBanners();
    } catch (error) {
      toast.error(isEditing ? "Failed to update banner" : "Failed to add banner");
    }
  };

  const resetForm = () => {
    setFormData({ title: '', subtitle: '', image: '', link: '/', active: true, order: 0 });
    setIsEditing(false);
    setEditId(null);
    setNewlyUploadedImages([]); // Clear session tracking
  };

  const cleanupNewImages = async () => {
    if (newlyUploadedImages.length === 0) return;
    try {
        console.log("Cleaning up unsaved banner images:", newlyUploadedImages);
        await Promise.all(newlyUploadedImages.map(url => 
            axiosClient.delete('/upload', { data: { url } })
        ));
    } catch (error) {
        console.error("Error during cancel cleanup:", error);
    } finally {
        setNewlyUploadedImages([]);
    }
  };

  const handleCancel = async () => {
    await cleanupNewImages();
    resetForm();
    setShowModal(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this banner?")) return;
    try {
      await axiosClient.delete(`/banners/${id}`);
      toast.success("Banner deleted");
      fetchBanners();
    } catch (error) {
      toast.error("Failed to delete banner");
    }
  };

  const toggleStatus = async (banner) => {
    try {
      await axiosClient.put(`/banners/${banner._id}`, { active: !banner.active });
      toast.success("Status updated");
      fetchBanners();
    } catch (error) {
      toast.error("Failed to update status");
    }
  };

  const addImage = (image) => {
    setFormData(prev => ({ ...prev, image }));
    setNewlyUploadedImages(prev => [...prev, image]); // Track for cleanup
  };

  const removeImage = (image) => {
    setFormData(prev => ({ ...prev, image: '' }));
    setNewlyUploadedImages(prev => prev.filter(url => url !== image)); // Stop tracking if already deleted
  };

  return (
    <div className={styles.adminPage}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Banner Management</h1>
        <button className={styles.addBtn} onClick={() => { resetForm(); setShowModal(true); }}>
          <FiPlus /> Add New Banner
        </button>
      </div>
      
      <div className={styles.content}>
        {loading ? (
          <p>Loading banners...</p>
        ) : (
          <AdminTable
              data={banners}
              emptyMessage="No banners found."
              columns={[
                  {
                      header: 'Sr No.',
                      render: (_, idx) => idx + 1
                  },
                  {
                      header: 'Preview',
                      render: (row) => (
                          <img 
                              src={row.image} 
                              alt={row.title} 
                              style={{ height: '60px', width: '120px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #ddd' }} 
                          />
                      )
                  },
                  {
                      header: 'Title',
                      render: (row) => (
                        <div>
                          <div style={{ fontWeight: '500' }}>{row.title}</div>
                          <div style={{ fontSize: '12px', color: '#666' }}>{row.subtitle}</div>
                        </div>
                      )
                  },
                  {
                      header: 'Link URL',
                      render: (row) => <span style={{ color: '#667eea', fontSize: '13px' }}>{row.link}</span>
                  },
                  {
                      header: 'Status',
                      render: (row) => (
                        <div onClick={() => toggleStatus(row)} style={{ cursor: 'pointer' }}>
                          <StatusBadge status={row.active ? 'Active' : 'Inactive'} />
                        </div>
                      )
                  },
                  {
                      header: 'Actions',
                      render: (row) => (
                          <div style={{ display: 'flex', gap: '8px' }}>
                              <button 
                                onClick={() => handleEdit(row)}
                                style={{ color: '#667eea', padding: '6px', cursor: 'pointer', border: '1px solid #c3dafe', borderRadius: '4px', background: '#ebf4ff', display: 'flex' }}
                              >
                                <FiEdit2 size={14} />
                              </button>
                              <button 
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

      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white', padding: '30px', borderRadius: '12px', width: '600px', maxWidth: '90%',
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', maxHeight: '90vh', overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h2 style={{ margin: 0 }}>{isEditing ? 'Edit Banner' : 'Add New Banner'}</h2>
              <FiX onClick={handleCancel} style={{ cursor: 'pointer', fontSize: '24px' }} />
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <div style={{ display: 'flex', gap: '15px' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Title *</label>
                  <input 
                    type="text" required placeholder="Summer Arrivals"
                    style={{ width: 'calc(100% - 20px)', padding: '10px', borderRadius: '6px', border: '1px solid #ddd', outline: 'none' }}
                    value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div style={{ width: '100px' }}>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Order</label>
                  <input 
                    type="number" min="0"
                    style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ddd', outline: 'none' }}
                    value={formData.order} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Subtitle (Optional)</label>
                <input 
                  type="text" placeholder="Up to 50% OFF"
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ddd', outline: 'none' }}
                  value={formData.subtitle} onChange={e => setFormData({...formData, subtitle: e.target.value})}
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Link URL</label>
                <input 
                  type="text" placeholder="/products"
                  style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ddd', outline: 'none' }}
                  value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})}
                />
              </div>

              <ImageUploadInput
                label="Banner Image *"
                items={formData.image ? [formData.image] : []}
                onAdd={addImage}
                onRemove={removeImage}
                maxImages={1}
              />

              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                <button 
                  type="button" onClick={handleCancel}
                  style={{ flex: 1, padding: '12px', borderRadius: '6px', border: '1px solid #ddd', background: '#f9fafb', cursor: 'pointer' }}
                >Cancel</button>
                <button 
                  type="submit"
                  style={{ flex: 1, padding: '12px', borderRadius: '6px', border: 'none', background: '#667eea', color: 'white', cursor: 'pointer', fontWeight: '600' }}
                >{isEditing ? 'Update Banner' : 'Add Banner'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminBanners
