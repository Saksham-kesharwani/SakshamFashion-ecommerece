import React, { useState, useEffect, useRef, useMemo } from 'react'
import { Link } from 'react-router-dom'
import styles from './Home.module.css'
import { FaWhatsapp, FaChevronLeft, FaChevronRight, FaSpinner } from 'react-icons/fa'
import Hero from '../../components/home/Hero'
import StatsSection from '../../components/home/StatsSection'
import Categories from '../../components/home/Categories'
import Testimonials from '../../components/home/Testimonials'
import axiosClient from '../../api/axiosClient'
import ProductHomepageCard from '../../components/home/ProductHomepageCard'
import ProductSection from '../../components/home/ProductSection/ProductSection'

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

  // Memoize filtered products to prevent expensive re-calculations on scroll re-renders
  const featuredProducts = useMemo(() => products.slice(0, 8), [products])
  const tshirtProducts = useMemo(() => products.filter(product => product.category === 'T-Shirt'), [products])
  const sweaterProducts = useMemo(() => products.filter(product => product.category === 'Sweater'), [products])
  const jeanProducts = useMemo(() => products.filter(product => product.category === 'Jeans'), [products])
  const shirtProducts = useMemo(() => products.filter(product => product.category === 'Shirt'), [products])
  const pantProducts = useMemo(() => products.filter(product => product.category === 'Pants'), [products])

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
      case 'tshirts':
        return tshirtProducts
      case 'sweaters':
        return sweaterProducts
      case 'jeans':
        return jeanProducts
      case 'shirts':
        return shirtProducts
      case 'pants':
        return pantProducts
      default:
        return []
    }
  }



  return (
    <>
      <Hero />
      <div className={styles.categ}>
        <Categories />
      </div>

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
      <ProductSection 
          title="T-Shirts" 
          products={getSectionProducts('tshirts')} 
          loading={loading} 
          sectionKey="tshirts" 
          sliderRef={(el) => sliderRefs.current['tshirts'] = el} 
      />
      <ProductSection 
          title="Sweaters" 
          products={getSectionProducts('sweaters')} 
          loading={loading} 
          sectionKey="sweaters" 
          sliderRef={(el) => sliderRefs.current['sweaters'] = el} 
      />
      <ProductSection 
          title="Jeans" 
          products={getSectionProducts('jeans')} 
          loading={loading} 
          sectionKey="jeans" 
          sliderRef={(el) => sliderRefs.current['jeans'] = el} 
      />
      <ProductSection 
          title="Shirts" 
          products={getSectionProducts('shirts')} 
          loading={loading} 
          sectionKey="shirts" 
          sliderRef={(el) => sliderRefs.current['shirts'] = el} 
      />
      <ProductSection 
          title="Pants" 
          products={getSectionProducts('pants')} 
          loading={loading} 
          sectionKey="pants" 
          sliderRef={(el) => sliderRefs.current['pants'] = el} 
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