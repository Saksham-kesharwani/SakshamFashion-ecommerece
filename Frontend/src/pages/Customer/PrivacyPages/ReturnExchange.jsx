import React from 'react';
import styles from './PolicyPage.module.css';

function ReturnExchange() {
    return (
        <div className={styles.policyPage}>
            <div className={styles.container}>
                <h1>Return & Exchange</h1>
                <p className={styles.lastUpdated}>Last Updated: October 2023</p>

                <section className={styles.section}>
                    <h2>Retun Policy</h2>
                    <p>We want you to be completely satisfied with your purchase. If you are not happy with your item, you can return it within 7 days of delivery for a refund or exchange.</p>
                    <p>To be eligible for a return, your item must be:</p>
                    <ul>
                        <li>Unused and in the same condition as you received it.</li>
                        <li>In the original packaging with all tags attached.</li>
                        <li>Accompanied by the original receipt or proof of purchase.</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>How to Initiate a Return</h2>
                    <p>To start a return, please contact our support team at <strong>support@sakshamfashion.com</strong> or call us at <strong>+91 96858 95487</strong>. Provide your order number and the reason for the return.</p>
                    <p>Once your return is approved, we will provide you with the return shipping address and instructions.</p>
                </section>

                <section className={styles.section}>
                    <h2>Exchanges</h2>
                    <p>The fastest way to ensure you get what you want is to return the item you have, and once the return is accepted, make a separate purchase for the new item. However, if you wish to exchange for a different size of the same product, please mentioned it during your return request.</p>
                </section>

                <section className={styles.section}>
                    <h2>Non-Returnable Items</h2>
                    <p>Certain types of items cannot be returned, like custom products (such as special orders or personalized items) and personal care goods (such as innerwear). Please get in touch if you have questions or concerns about your specific item.</p>
                </section>
            </div>
        </div>
    );
}

export default ReturnExchange;
