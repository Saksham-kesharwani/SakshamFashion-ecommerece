import React, { useState, useEffect, useRef, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import styles from './Home.module.css'
import { FaWhatsapp, FaChevronLeft, FaChevronRight, FaSpinner } from 'react-icons/fa'
import Hero from '../../../components/home/Hero/Hero'
import StatsSection from '../../../components/home/StatsSection/StatsSection'

import Testimonials from '../../../components/home/Testimonials/Testimonials'
import axiosClient from '../../../api/axiosClient'
import ProductHomepageCard from '../../../components/home/ProductHomepageCard/ProductHomepageCard'
import ProductSection from '../../../components/home/ProductSection/ProductSection'

function Home() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const sliderRefs = useRef({
    featured: null,
    tshirts: null,
    sweaters: null,
    jeans: null,
    shirts: null,
    pants: null
  })
  const [currentItems, setCurrentItems] = useState({
    featured: 1,
    tshirts: 1,
    sweaters: 1,
    jeans: 1,
    shirts: 1,
    pants: 1
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await axiosClient.get('/products')
        setProducts(response.data)
        setError(null)
      } catch (error) {
        console.error('Error fetching products:', error)
        setError('Failed to load products. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  // Filter products by 'featured' tag for the featured section
  const featuredProducts = useMemo(() => {
    return products.filter(p => p.tags && p.tags.includes('featured'))
  }, [products])


  useEffect(() => {
    if (products.length > 0) {
      const sliderKeys = Object.keys(sliderRefs.current)

      const handleDragScroll = (section) => {
        return () => {
          updateItemCount(section)
        }
      }

      sliderKeys.forEach(section => {
        const slider = sliderRefs.current[section]
        if (slider) {
          slider.addEventListener('scroll', handleDragScroll(section))
        }
      })

      return () => {
        sliderKeys.forEach(section => {
          const slider = sliderRefs.current[section]
          if (slider) {
            slider.removeEventListener('scroll', handleDragScroll(section))
          }
        })
      }
    }
  }, [products])

  const updateItemCount = (section) => {
    const slider = sliderRefs.current[section]
    if (slider && products.length > 0) {
      const itemWidth = slider.children[0]?.offsetWidth || 320
      const visibleItems = Math.round(slider.clientWidth / (itemWidth + 24))
      const sectionProducts = getSectionProducts(section)
      const totalItems = sectionProducts.length
      const scrollPosition = Math.round(slider.scrollLeft / (itemWidth + 24)) + 1
      const displayCount = Math.min(visibleItems, totalItems - scrollPosition + 1)
      setCurrentItems(prev => ({
        ...prev,
        [section]: scrollPosition
      }))
    }
  }

  const getSectionProducts = (section) => {
    switch (section) {
      case 'featured':
        return featuredProducts
      default:
        return []
    }
  }



  return (
    <>
      <Helmet>
        <title>Saksham Fashion | Let's Shop Beyond Boundaries</title>
        <meta name="description" content="Discover premium quality fashion at Saksham Fashion. Shop our featured collection of T-shirts, sweaters, jeans, and more." />
        <meta property="og:title" content="Saksham Fashion | Let's Shop Beyond Boundaries" />
        <meta property="og:description" content="Discover premium quality fashion at Saksham Fashion. Shop our featured collection today." />
      </Helmet>
      <Hero />


      {error && (
        <div className={styles.errorContainer}>
          <p className={styles.errorText}>{error}</p>
        </div>
      )}

      <ProductSection
        title="Featured Products"
        products={getSectionProducts('featured')}
        loading={loading}
        sectionKey="featured"
        sliderRef={(el) => sliderRefs.current['featured'] = el}
      />


      <Testimonials />

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.whatsappButton}
      >
        <FaWhatsapp />
      </a>
    </>
  )
}

export default Home;