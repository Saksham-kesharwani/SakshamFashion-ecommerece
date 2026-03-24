import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Hero.module.css'
import axiosClient from '../../../api/axiosClient'

const defaultSlides = [
    {
        id: 'default-1',
        title: "Elevate Your Style",
        subtitle: "Discover curated fashion that speaks to your personality",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&q=75",
        ctaText: "Explore Products",
        ctaLink: "/"
    },
    {
        id: 'default-2',
        title: "Premium Quality",
        subtitle: "Handcrafted garments made with the finest materials",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&auto=format&q=75",
        ctaText: "Shop Premium",
        ctaLink: "/"
    }
]

function Hero() {
    const [banners, setBanners] = useState([]);
    const scrollRef = useRef(null)

    useEffect(() => {
        const fetchBanners = async () => {
            try {
                const res = await axiosClient.get('/banners');
                if (res.data && res.data.length > 0) {
                    setBanners(res.data);
                } else {
                    setBanners(defaultSlides);
                }
            } catch (error) {
                console.error("Error fetching banners:", error);
                setBanners(defaultSlides);
            }
        };
        fetchBanners();
    }, []);

    useEffect(() => {
        const slider = scrollRef.current
        if (!slider || banners.length === 0) return

        let scrollInterval

        const startScroll = () => {
            scrollInterval = setInterval(() => {
                const firstChild = slider.querySelector(`.${styles.slide}`)
                if (!firstChild) return

                const slideWidth = firstChild.offsetWidth
                const scrollAmount = slideWidth + 20
                const maxScrollLeft = slider.scrollWidth - slider.clientWidth

                if (slider.scrollLeft >= maxScrollLeft - 10) {
                    slider.scrollTo({ left: 0, behavior: 'smooth' })
                } else {
                    slider.scrollBy({ left: scrollAmount, behavior: 'smooth' })
                }
            }, 5000)
        }

        const stopScroll = () => clearInterval(scrollInterval)

        startScroll()

        slider.addEventListener('mouseenter', stopScroll)
        slider.addEventListener('mouseleave', startScroll)
        slider.addEventListener('touchstart', stopScroll)
        slider.addEventListener('touchend', startScroll)

        return () => {
            clearInterval(scrollInterval)
            slider.removeEventListener('mouseenter', stopScroll)
            slider.removeEventListener('mouseleave', startScroll)
            slider.removeEventListener('touchstart', stopScroll)
            slider.removeEventListener('touchend', startScroll)
        }
    }, [banners]);

    return (
        <section className={styles.heroSection}>
            <div className={styles.slides} ref={scrollRef}>
                {banners.map((banner) => (
                    <div
                        key={banner._id || banner.id}
                        className={styles.slide}
                        style={{
                            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 100%), url(${banner.image})`
                        }}
                    >
                        <div className={styles.content}>
                            <h1 className={styles.title}>{banner.title}</h1>
                            {banner.subtitle && <p className={styles.subtitle}>{banner.subtitle}</p>}
                            <Link to={banner.link || banner.ctaLink} className={styles.ctaButton}>
                                {banner.ctaText || 'Shop Now'}
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Hero