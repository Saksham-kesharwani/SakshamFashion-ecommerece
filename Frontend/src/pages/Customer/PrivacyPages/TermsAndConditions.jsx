import React from 'react';
import styles from './PolicyPage.module.css';

function TermsAndConditions() {
    return (
        <div className={styles.policyPage}>
            <div className={styles.container}>
                <h1>Terms and Conditions</h1>
                <p className={styles.lastUpdated}>Last Updated: October 2023</p>

                <section className={styles.section}>
                    <h2>1. Introduction</h2>
                    <p>Welcome to Saksham Fashion. These Terms and Conditions govern your use of our website located at sakshamfashion.com and your purchase of any products from us.</p>
                    <p>By accessing our website and/or purchasing something from us, you engage in our “Service” and agree to be bound by the following terms and conditions.</p>
                </section>

                <section className={styles.section}>
                    <h2>2. Intellectual Property</h2>
                    <p>All content included on this site, such as text, graphics, logos, images, and software, is the property of Saksham Fashion or its content suppliers and protected by international copyright laws.</p>
                </section>

                <section className={styles.section}>
                    <h2>3. User Account</h2>
                    <p>If you use this site, you are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer, and you agree to accept responsibility for all activities that occur under your account or password.</p>
                </section>

                <section className={styles.section}>
                    <h2>4. Product Information</h2>
                    <p>We attempt to be as accurate as possible. However, we do not warrant that product descriptions or other content of this site is accurate, complete, reliable, current, or error-free.</p>
                </section>

                <section className={styles.section}>
                    <h2>5. Pricing and Availability</h2>
                    <p>All prices are subject to change without notice. We reserve the right at any time to modify or discontinue the Service (or any part or content thereof) without notice at any time.</p>
                </section>

                <section className={styles.section}>
                    <h2>6. Limitation of Liability</h2>
                    <p>Saksham Fashion shall not be liable for any special or consequential damages that result from the use of, or the inability to use, the materials on this site or the performance of the products.</p>
                </section>

                <section className={styles.section}>
                    <h2>7. Governing Law</h2>
                    <p>These terms and conditions are governed by and construed in accordance with the laws of India and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
                </section>

                <section className={styles.section}>
                    <h2>8. Contact Information</h2>
                    <p>Questions about the Terms of Service should be sent to us at <strong>support@sakshamfashion.com</strong>.</p>
                </section>
            </div>
        </div>
    );
}

export default TermsAndConditions;
