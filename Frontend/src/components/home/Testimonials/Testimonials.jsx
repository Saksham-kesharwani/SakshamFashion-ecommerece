import React, { useEffect, useRef } from 'react'
import styles from './Testimonials.module.css'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

function Testimonials() {
    const scrollRef = useRef(null)

    const testimonials = [
        {
            name: "Priya Sharma",
            location: "Mumbai",
            rating: 5,
            text: "Amazing quality and fast delivery! The dresses are exactly as shown in the pictures. Will definitely shop again.",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face&auto=format&q=75"
        },
        {
            name: "Rahul Kumar",
            location: "Delhi",
            rating: 5,
            text: "Great variety of traditional wear. The fabric quality is excellent and the stitching is perfect. Highly recommended!",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face&auto=format&q=75"
        },
        {
            name: "Anjali Patel",
            location: "Ahmedabad",
            rating: 5,
            text: "Love the variety and the customer service is outstanding. Found the perfect outfit for my wedding reception.",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face&auto=format&q=75"
        },
        {
            name: "Sneha Reddy",
            location: "Hyderabad",
            rating: 5,
            text: "The selection of jewelry is breathtaking. I bought a necklace set and the craftsmanship is superb. Very happy with my purchase!",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face&auto=format&q=75"
        },
        {
            name: "Vikram Singh",
            location: "Jaipur",
            rating: 5,
            text: "Excellent shopping experience. The sizing guide was very helpful and the fit is perfect. The delivery was right on time.",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face&auto=format&q=75"
        },
        {
            name: "Meera Iyer",
            location: "Bangalore",
            rating: 5,
            text: "I've been a regular customer for months now. The quality of fabric and the unique designs kept me coming back. Five stars!",
            avatar: "https://images.unsplash.com/photo-1554151228-14d9def656e4?w=100&h=100&fit=crop&crop=face&auto=format&q=75"
        }
    ]

    useEffect(() => {
        const slider = scrollRef.current
        if (!slider) return

        let scrollInterval
        let currentIndex = 0

        const startScroll = () => {
            scrollInterval = setInterval(() => {
                const totalItems = testimonials.length
                if (totalItems === 0) return

                currentIndex = (currentIndex + 1) % totalItems

                const slide = slider.children[currentIndex]
                if (slide) {
                    const containerRect = slider.getBoundingClientRect()
                    const slideRect = slide.getBoundingClientRect()
                    
                    const scrollLeft = slider.scrollLeft + (slideRect.left - containerRect.left) - (containerRect.width / 2) + (slideRect.width / 2)
                    
                    slider.scrollTo({
                        left: scrollLeft,
                        behavior: 'smooth'
                    })
                }
            }, 4000)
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
        <section className={styles.testimonials}>
            <div className={styles.container}>
                <h2 className={styles.title}>What Our Customers Say</h2>
                <div className={styles.testimonialsGrid} ref={scrollRef}>
                    {testimonials.map((testimonial, index) => (
                        <div key={index} className={styles.testimonialCard}>
                            <div className={styles.quoteIcon}>
                                <FaQuoteLeft />
                            </div>
                            <div className={styles.rating}>
                                {Array.from({ length: testimonial.rating }, (_, i) => (
                                    <FaStar key={i} className={styles.star} />
                                ))}
                            </div>
                            <p className={styles.text}>{testimonial.text}</p>
                            <div className={styles.customer}>
                                <img
                                    src={testimonial.avatar}
                                    alt={testimonial.name}
                                    className={styles.avatar}
                                />
                                <div className={styles.customerInfo}>
                                    <h4 className={styles.name}>{testimonial.name}</h4>
                                    <span className={styles.location}>{testimonial.location}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Testimonials;