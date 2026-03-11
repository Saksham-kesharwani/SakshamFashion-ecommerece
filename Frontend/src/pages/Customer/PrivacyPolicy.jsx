import React from 'react';
import styles from './PolicyPage.module.css';

function PrivacyPolicy() {
    return (
        <div className={styles.policyPage}>
            <div className={styles.container}>
                <h1>Privacy Policy</h1>
                <p className={styles.lastUpdated}>Last Updated: October 2023</p>

                <section className={styles.section}>
                    <h2>1. Information Collection</h2>
                    <p>We collect information from you when you register on our site, place an order, subscribe to our newsletter, or fill out a form.</p>
                    <p>When ordering or registering on our site, as appropriate, you may be asked to enter your: name, e-mail address, mailing address, or phone number.</p>
                </section>

                <section className={styles.section}>
                    <h2>2. Information Usage</h2>
                    <p>Any of the information we collect from you may be used in one of the following ways:</p>
                    <ul>
                        <li>To personalize your experience (your information helps us to better respond to your individual needs).</li>
                        <li>To improve our website (we continually strive to improve our website offerings based on the information and feedback we receive from you).</li>
                        <li>To improve customer service (your information helps us to more effectively respond to your customer service requests and support needs).</li>
                        <li>To process transactions.</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>3. Information Protection</h2>
                    <p>We implement a variety of security measures to maintain the safety of your personal information when you place an order or enter, submit, or access your personal information.</p>
                    <p>We offer the use of a secure server. All supplied sensitive/credit information is transmitted via Secure Socket Layer (SSL) technology and then encrypted into our Payment gateway providers database only to be accessible by those authorized with special access rights to such systems, and are required to keep the information confidential.</p>
                </section>

                <section className={styles.section}>
                    <h2>4. Cookies Usage</h2>
                    <p>Yes (Cookies are small files that a site or its service provider transfers to your computers hard drive through your Web browser (if you allow) that enables the sites or service providers systems to recognize your browser and capture and remember certain information).</p>
                    <p>We use cookies to help us remember and process the items in your shopping cart and understand and save your preferences for future visits.</p>
                </section>

                <section className={styles.section}>
                    <h2>5. Third Party Disclosure</h2>
                    <p>We do not sell, trade, or otherwise transfer to outside parties your personally identifiable information. This does not include trusted third parties who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential.</p>
                </section>

                <section className={styles.section}>
                    <h2>6. Contact Us</h2>
                    <p>If there are any questions regarding this privacy policy, you may contact us using the information below:</p>
                    <p><strong>Email:</strong> support@sakshamfashion.com</p>
                </section>
            </div>
        </div>
    );
}

export default PrivacyPolicy;
