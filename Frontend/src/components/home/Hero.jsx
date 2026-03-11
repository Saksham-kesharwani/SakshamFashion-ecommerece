import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import styles from './Hero.module.css'

const slides = [
    {
        id: 1,
        title: "Elevate Your Style",
        subtitle: "Discover curated fashion that speaks to your unique personality",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=800&fit=crop",
        ctaText: "Explore Collection",
        ctaLink: "/products"
    },
    {
        id: 2,
        title: "Premium Quality",
        subtitle: "Handcrafted garments made with the finest materials and attention to detail",
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=800&fit=crop",
        ctaText: "Shop Premium",
        ctaLink: "/products"
    },
    {
        id: 3,
        title: "New Season Arrivals",
        subtitle: "Be the first to wear the latest trends and timeless classics",
        image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1200&h=800&fit=crop",
        ctaText: "View New Arrivals",
        ctaLink: "/products"
    }
]

function Hero() {

    const scrollRef = useRef(null)

    useEffect(() => {
        const slider = scrollRef.current
        if (!slider) return

        let scrollInterval

        const startScroll = () => {
            scrollInterval = setInterval(() => {
                if (slider.children.length === 0) return

                const slideWidth = slider.children[0].offsetWidth
                const scrollAmount = slideWidth + 20

                const maxScrollLeft = slider.scrollWidth - slider.clientWidth

                if (slider.scrollLeft >= maxScrollLeft - 10) {
                    slider.scrollTo({ left: 0, behavior: 'smooth' })
                } else {
                    slider.scrollBy({ left: scrollAmount, behavior: 'smooth' })
                }
            }, 5000)
        }

        const stopScroll = () => {
            clearInterval(scrollInterval)
        }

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

    }, [])

    return (
        <section className={styles.heroSection}>
            <div className={styles.slides} ref={scrollRef}>
                {slides.map((slide) => (
                    <div
                        key={slide.id}
                        className={styles.slide}
                        style={{
                            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 100%), url(${slide.image})`
                        }}
                    >
                        <div className={styles.content}>
                            <h1 className={styles.title}>{slide.title}</h1>
                            <p className={styles.subtitle}>{slide.subtitle}</p>
                            <Link to={slide.ctaLink} className={styles.ctaButton}>
                                {slide.ctaText}
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Hero