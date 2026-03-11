import React, { useState } from 'react';
import styles from './Contact.module.css';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 5000);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className={styles.contactPage}>
            <div className={styles.header}>
                <h1>Contact Us</h1>
                <p>Have questions? We'd love to hear from you.</p>
            </div>

            <div className={styles.container}>
                <div className={styles.infoSection}>
                    <h2>Get in Touch</h2>
                    <p className={styles.intro}>
                        Feel free to contact us for any inquiries, wholesale requirements, or feedback. 
                        Our team will get back to you as soon as possible.
                    </p>

                    <div className={styles.infoGrid}>
                        <div className={styles.infoItem}>
                            <div className={styles.icon}><FaPhone /></div>
                            <div>
                                <h4>Call Us</h4>
                                <p>+91 96858 95487</p>
                            </div>
                        </div>

                        <div className={styles.infoItem}>
                            <div className={styles.icon}><FaEnvelope /></div>
                            <div>
                                <h4>Email Us</h4>
                                <p>support@sakshamfashion.com</p>
                            </div>
                        </div>

                        <div className={styles.infoItem}>
                            <div className={styles.icon}><FaMapMarkerAlt /></div>
                            <div>
                                <h4>Visit Us</h4>
                                <p>In Front of Shimla Hotel, Gujarati bajar, Sagar, Madhya Pradesh, India 470002</p>
                            </div>
                        </div>

                        <div className={styles.infoItem}>
                            <div className={styles.icon}><FaClock /></div>
                            <div>
                                <h4>Business Hours</h4>
                                <p>Mon - Sat: 10:00 AM - 9:00 PM<br />Sun: Closed</p>
                            </div>
                        </div>
                    </div>

                    <div className={styles.map}>
                        {/* Placeholder for Google Map */}
                        <div className={styles.mapPlaceholder}>
                            <span>Interactive Map Coming Soon</span>
                        </div>
                    </div>
                </div>

                <div className={styles.formSection}>
                    <div className={styles.formCard}>
                        <h3>Send us a Message</h3>
                        {submitted && (
                            <div className={styles.successMessage}>
                                Thank you! Your message has been sent successfully.
                            </div>
                        )}
                        <form onSubmit={handleSubmit}>
                            <div className={styles.formGroup}>
                                <label>Your Name</label>
                                <input 
                                    type="text" 
                                    name="name" 
                                    value={formData.name} 
                                    onChange={handleChange} 
                                    required 
                                    placeholder="Enter your full name"
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Email Address</label>
                                <input 
                                    type="email" 
                                    name="email" 
                                    value={formData.email} 
                                    onChange={handleChange} 
                                    required 
                                    placeholder="yourname@gmail.com"
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Subject</label>
                                <input 
                                    type="text" 
                                    name="subject" 
                                    value={formData.subject} 
                                    onChange={handleChange} 
                                    required 
                                    placeholder="How can we help?"
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Message</label>
                                <textarea 
                                    name="message" 
                                    value={formData.message} 
                                    onChange={handleChange} 
                                    required 
                                    placeholder="Tell us what's on your mind..."
                                ></textarea>
                            </div>
                            <button type="submit" className={styles.submitBtn}>
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
