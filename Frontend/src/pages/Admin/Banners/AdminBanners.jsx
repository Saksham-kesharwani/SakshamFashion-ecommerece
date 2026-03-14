import React, { useState } from 'react'
import styles from '../AdminPageTemplate.module.css'
import AdminTable from '../../../components/ui/AdminTable/AdminTable'
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge'

function AdminBanners() {
  const [banners, setBanners] = useState([
    { id: 1, title: 'Summer Sale 2024', image: 'https://via.placeholder.com/800x300.png?text=Summer+Sale', link: '/category/summer', active: true },
    { id: 2, title: 'New Arrivals Showcase', image: 'https://via.placeholder.com/800x300.png?text=New+Arrivals', link: '/products/new', active: true },
    { id: 3, title: 'Winter Clearance', image: 'https://via.placeholder.com/800x300.png?text=Winter+Clearance', link: '/category/winter', active: false },
  ]);

  return (
    <div className={styles.adminPage}>
      <h1>Banner Management</h1>
      
      <div className={styles.content}>
        <button className={styles.addBtn} onClick={() => alert('Add Banner modal would open here!')}>
          + Add New Banner
        </button>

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
                    render: (row) => <span style={{ fontWeight: '500' }}>{row.title}</span>
                },
                {
                    header: 'Link URL',
                    render: (row) => <span style={{ color: '#667eea' }}>{row.link}</span>
                },
                {
                    header: 'Status',
                    render: (row) => <StatusBadge status={row.active ? 'Active' : 'Inactive'} />
                },
                {
                    header: 'Actions',
                    render: () => (
                        <>
                            <button style={{ marginRight: '8px', padding: '4px 8px', cursor: 'pointer', border: '1px solid #ddd', borderRadius: '4px', background: '#fff' }}>Edit</button>
                            <button style={{ color: '#dc2626', padding: '4px 8px', cursor: 'pointer', border: '1px solid #fecaca', borderRadius: '4px', background: '#fef2f2' }}>Delete</button>
                        </>
                    )
                }
            ]}
        />
      </div>
    </div>
  )
}

export default AdminBanners
