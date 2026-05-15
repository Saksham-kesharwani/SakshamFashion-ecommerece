import React, { useState, useEffect } from 'react'
import templateStyles from '../AdminPageTemplate.module.css'
import bannerStyles from './AdminBanners.module.css'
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
    order: 0,
    device: 'all'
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
      order: banner.order || 0,
      device: banner.device || 'all'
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
    setFormData({ title: '', subtitle: '', image: '', link: '/', active: true, order: 0, device: 'all' });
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
    <div className={templateStyles.adminPage}>
      <div className={bannerStyles.header}>
        <h1>Banner Management</h1>
        <button className={templateStyles.addBtn} onClick={() => { resetForm(); setShowModal(true); }}>
          <FiPlus /> Add New Banner
        </button>
      </div>
      
      <div className={templateStyles.content}>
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
                              className={bannerStyles.previewImg}
                          />
                      )
                  },
                  {
                      header: 'Title',
                      render: (row) => (
                        <div>
                          <div className={bannerStyles.titleContainer}>{row.title}</div>
                          <div className={bannerStyles.subtitleText}>{row.subtitle}</div>
                        </div>
                      )
                  },
                  {
                      header: 'Link URL',
                      render: (row) => <span className={bannerStyles.linkText}>{row.link}</span>
                  },
                  {
                      header: 'Device',
                      render: (row) => <span style={{ textTransform: 'capitalize' }}>{row.device || 'All'}</span>
                  },
                  {
                      header: 'Status',
                      render: (row) => (
                        <div onClick={() => toggleStatus(row)} className={bannerStyles.statusContainer}>
                          <StatusBadge status={row.active ? 'Active' : 'Inactive'} />
                        </div>
                      )
                  },
                  {
                      header: 'Actions',
                      render: (row) => (
                          <div className={bannerStyles.actionButtons}>
                              <button 
                                onClick={() => handleEdit(row)}
                                className={bannerStyles.editBtn}
                              >
                                <FiEdit2 size={14} />
                              </button>
                              <button 
                                onClick={() => handleDelete(row._id)}
                                className={bannerStyles.deleteBtn}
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
        <div className={bannerStyles.modalOverlay}>
          <div className={bannerStyles.modalContent}>
            <div className={bannerStyles.modalHeader}>
              <h2>{isEditing ? 'Edit Banner' : 'Add New Banner'}</h2>
              <FiX onClick={handleCancel} className={bannerStyles.closeIcon} />
            </div>
            <form onSubmit={handleSubmit} className={bannerStyles.form}>
              <div className={bannerStyles.formRow}>
                <div className={bannerStyles.formGroup}>
                  <label className={bannerStyles.formLabel}>Title *</label>
                  <input 
                    type="text" required placeholder="Summer Arrivals"
                    className={bannerStyles.inputField}
                    value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className={bannerStyles.orderInputWrapper}>
                  <label className={bannerStyles.formLabel}>Order</label>
                  <input 
                    type="number" min="0"
                    className={bannerStyles.inputField}
                    value={formData.order} onChange={e => setFormData({...formData, order: parseInt(e.target.value)})}
                  />
                </div>
              </div>

              <div>
                <label className={bannerStyles.formLabel}>Subtitle (Optional)</label>
                <input 
                  type="text" placeholder="Up to 50% OFF"
                  className={bannerStyles.inputField}
                  value={formData.subtitle} onChange={e => setFormData({...formData, subtitle: e.target.value})}
                />
              </div>

              <div>
                <label className={bannerStyles.formLabel}>Link URL</label>
                <input 
                  type="text" placeholder="/products"
                  className={bannerStyles.inputField}
                  value={formData.link} onChange={e => setFormData({...formData, link: e.target.value})}
                />
              </div>

              <div>
                <label className={bannerStyles.formLabel}>Target Device</label>
                <select 
                  className={bannerStyles.inputField}
                  value={formData.device} 
                  onChange={e => setFormData({...formData, device: e.target.value})}
                >
                  <option value="all">All Devices</option>
                  <option value="desktop">Desktop Only</option>
                  <option value="mobile">Mobile Only</option>
                </select>
              </div>

              <ImageUploadInput
                label="Banner Image *"
                items={formData.image ? [formData.image] : []}
                onAdd={addImage}
                onRemove={removeImage}
                maxImages={1}
              />

              <div className={bannerStyles.modalFooter}>
                <button 
                  type="button" onClick={handleCancel}
                  className={bannerStyles.cancelBtn}
                >Cancel</button>
                <button 
                  type="submit"
                  className={bannerStyles.submitBtn}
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
