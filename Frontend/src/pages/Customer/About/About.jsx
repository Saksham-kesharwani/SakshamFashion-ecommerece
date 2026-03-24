import React from 'react';
import { Helmet } from 'react-helmet-async';
import styles from './About.module.css';

function About() {
    return (
        <div className={styles.aboutPage}>
            <Helmet>
                <title>About Us | Saksham Fashion</title>
                <meta name="description" content="Learn more about Saksham Fashion, our mission, and our commitment to premium quality apparel since 2010." />
            </Helmet>
            <section className={styles.hero}>
                <div className={styles.heroContent}>
                    <h1>Our Story</h1>
                    <p>Fusing timeless tradition with modern fashion since 2010.</p>
                </div>
            </section>

            <section className={styles.content}>
                <div className={styles.section}>
                    <div className={styles.textBlock}>
                        <h2>Who We Are</h2>
                        <p>
                            Saksham Fashion is a premier destination for high-quality clothing that blends comfort with style. 
                            Born from a passion for exquisite fabrics and contemporary designs, we've grown from a small boutique 
                            to a leading name in the fashion industry.
                        </p>
                        <p>
                            We believe that fashion is a form of self-expression. Our products are carefully curated to 
                            empower individuals to feel confident and look their best, no matter the occasion.
                        </p>
                    </div>
                    <div className={styles.imageBlock}>
                        <img src="https://images.unsplash.com/photo-1441984908747-52199f7d4681?auto=format&fit=crop&q=75&w=800" alt="Boutique" />
                    </div>
                </div>

                <div className={`${styles.section} ${styles.reverse}`}>
                    <div className={styles.textBlock}>
                        <h2>Our Mission</h2>
                        <p>
                            Our mission is simple: To provide premium fashion that doesn't compromise on sustainability or ethics. 
                            We work closely with local artisans and manufacturers to ensure that every garment is crafted with care 
                            and respect for both the environment and the people involved in the process.
                        </p>
                        <p>
                            We are committed to continuous innovation, ensuring that we stay ahead of trends while remaining 
                            true to the classic aesthetics that define our brand.
                        </p>
                    </div>
                    <div className={styles.imageBlock}>
                        <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=75&w=800" alt="Fashion Design" />
                    </div>
                </div>

                <div className={styles.values}>
                    <h2>Our Core Values</h2>
                    <div className={styles.valueGrid}>
                        <div className={styles.valueCard}>
                            <h3>Quality First</h3>
                            <p>We never settle for anything less than perfection in our fabrics and stitching.</p>
                        </div>
                        <div className={styles.valueCard}>
                            <h3>Integrity</h3>
                            <p>Transparent communication and ethical sourcing are at the heart of everything we do.</p>
                        </div>
                        <div className={styles.valueCard}>
                            <h3>Customer Focused</h3>
                            <p>Your satisfaction is our ultimate goal. We listen, adapt, and grow based on your needs.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default About;