import React from 'react'
import { FaFacebook, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.footerImage}>
                "Let's Shop Beyond Boundaries"
            </div>
            <div className={styles.footerDown}>
                <div className={styles.footerLogoSection}>
                    <div className={styles.footerLogo}>
                        <span className={styles.logoPart1}>Saksham Fashion</span> <br />
                        <span className={styles.logoPart2}>"Let's Shop Beyond Boundaries"</span>
                    </div>
                    <div className={styles.footerAddress}>
                        In Front of Shimla Hotel, Gujarati bajar<br />
                        Sagar, Madhya Pradesh, India <br />
                        Pincode: 470002 <br />
                        Phone: +91 96858 95487<br />
                        Email: support@sakshamfashion.com
                    </div>
                    <div className={styles.footerContact}>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebook /></a>
                        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"><FaTwitter /></a>
                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><FaYoutube /></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
                    </div>
                </div>
                <div className={styles.footerLinks}>
                    <span className={styles.footerLinkTitle}>Saksham Fashion</span>
                    <span><Link to="/about">About Us</Link></span>
                    <span><Link to="/contact">Contact Us</Link></span>
                    <span><Link to="/contact">Wholesale Enquiry</Link></span>
                    <span><Link to="/contact">Leave a Review</Link></span>
                </div>
                <div className={styles.footerLinks}>
                    <span className={styles.footerLinkTitle}>Buy</span>
                    <span><Link to="/track-order">Track Order</Link></span>
                    <span><Link to="/shipping-policy">Shipping Policy</Link></span>
                    <span><Link to="/return-exchange">Return &amp; Exchange</Link></span>
                    <span><Link to="/refund-policy">Refund Policy</Link></span>
                    <span><Link to="/size-guide">Size Guide</Link></span>
                </div>
                <div className={styles.footerLinks}>
                    <span className={styles.footerLinkTitle}>Guide and Help</span>
                    <span><Link to="/faqs">FAQS</Link></span>
                    <span><Link to="/terms-and-conditions">Terms and Conditions</Link></span>
                    <span><Link to="/privacy-policy">Privacy Policy</Link></span>
                </div>
            </div>
            <div className={styles.footerCopyright}>
                &copy; {new Date().getFullYear()} Saksham Fashion. All rights reserved.
            </div>
        </footer>
    )
}

export default React.memo(Footer)