import React from 'react'
import styles from './Testimonials.module.css'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'

function Testimonials() {
    const testimonials = [
        {
            name: "Priya Sharma",
            location: "Mumbai",
            rating: 5,
            text: "Amazing quality and fast delivery! The dresses are exactly as shown in the pictures. Will definitely shop again.",
            avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face"
        },
        {
            name: "Rahul Kumar",
            location: "Delhi",
            rating: 5,
            text: "Great collection of traditional wear. The fabric quality is excellent and the stitching is perfect. Highly recommended!",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
        },
        {
            name: "Anjali Patel",
            location: "Ahmedabad",
            rating: 5,
            text: "Love the variety and the customer service is outstanding. Found the perfect outfit for my wedding reception.",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face"
        }
    ]

    return (
        <section className={styles.testimonials}>
            <div className={styles.container}>
                <h2 className={styles.title}>What Our Customers Say</h2>
                <div className={styles.testimonialsGrid}>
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

export default Testimonials