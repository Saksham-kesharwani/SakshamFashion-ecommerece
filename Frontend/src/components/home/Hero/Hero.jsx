import React, { useEffect, useRef, useState } from 'react'
import styles from './Hero.module.css'
import axiosClient from '../../../api/axiosClient'
import { IoChevronBack, IoChevronForward } from 'react-icons/io5'

const defaultSlides = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1520&h=400&auto=format&fit=crop",
        link: "/shop"
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1520&h=400&auto=format&fit=crop",
        link: "/shop"
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1520&h=400&auto=format&fit=crop",
        link: "/shop"
    }
];

function Hero() {
    const [banners, setBanners] = useState(defaultSlides);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const scrollRef = useRef(null)

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleScroll = () => {
        if (scrollRef.current) {
            const index = Math.round(scrollRef.current.scrollLeft / scrollRef.current.offsetWidth);
            if (index !== currentIndex) {
                setCurrentIndex(index);
            }
        }
    };

    useEffect(() => {
        const slider = scrollRef.current;
        if (slider) {
            slider.addEventListener('scroll', handleScroll);
        }
        return () => {
            if (slider) slider.removeEventListener('scroll', handleScroll);
        };
    }, [currentIndex]);

    useEffect(() => {
        const fetchBanners = async () => {
            try { 
                const res = await axiosClient.get('/banners');
                if (res.data && res.data.length > 0) {
                    const filtered = res.data.filter(banner => {
                        const device = banner.device || 'all';
                        if (device === 'all') return true;
                        return isMobile ? device === 'mobile' : device === 'desktop';
                    });
                    
                    setBanners(filtered.length > 0 ? filtered : defaultSlides);
                }
            } catch (error) {
                console.error("Error fetching banners:", error);
            }
        };
        fetchBanners();
    }, [isMobile]);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % banners.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + banners.length) % banners.length);
    };

    useEffect(() => {
        if (banners.length <= 1) return;

        const interval = setInterval(() => {
            nextSlide();
        }, 8000);

        return () => clearInterval(interval);
    }, [banners]);

    // Only scrollTo if the scroll position is different from expected
    // to avoid fighting with manual scroll
    useEffect(() => {
        if (scrollRef.current) {
            const currentScroll = scrollRef.current.scrollLeft;
            const targetScroll = currentIndex * scrollRef.current.offsetWidth;
            if (Math.abs(currentScroll - targetScroll) > 10) {
                scrollRef.current.scrollTo({
                    left: targetScroll,
                    behavior: 'smooth'
                });
            }
        }
    }, [currentIndex]);

    return (
        <section className={styles.heroSection}>
            <div className={styles.slides} ref={scrollRef}>
                {banners.map((banner) => (
                    <a key={banner._id || banner.id} className={styles.slide} href={banner.link}>
                        <img src={banner.image} alt="Slide" />
                    </a>
                ))}
            </div>

            {banners.length > 1 && (
                <>
                    <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={prevSlide}>
                        <IoChevronBack />
                    </button>
                    <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={nextSlide}>
                        <IoChevronForward />
                    </button>

                    <div className={styles.dots}>
                        {banners.map((_, index) => (
                            <button
                                key={index}
                                className={`${styles.dot} ${index === currentIndex ? styles.active : ''}`}
                                onClick={() => setCurrentIndex(index)}
                            />
                        ))}
                    </div>
                </>
            )}
        </section>
    )
}

export default Hero;