import React from 'react';
import styles from './PolicyPage.module.css';

function RefundPolicy() {
    return (
        <div className={styles.policyPage}>
            <div className={styles.container}>
                <h1>Refund Policy</h1>
                <p className={styles.lastUpdated}>Last Updated: October 2023</p>

                <section className={styles.section}>
                    <h2>Overview</h2>
                    <p>Once we receive and inspect your return, we will notify you of the approval or rejection of your refund. If approved, the refund will be processed to your original method of payment.</p>
                </section>

                <section className={styles.section}>
                    <h2>Refund Timeline</h2>
                    <p>It typically takes 5-10 business days for the refund to reflect in your account, depending on your bank or card issuer's policies.</p>
                    <p>If you haven't received a refund yet, first check your bank account again. Then contact your credit card company, as it may take some time before your refund is officially posted.</p>
                </section>

                <section className={styles.section}>
                    <h2>Late or Missing Refunds</h2>
                    <p>If you've done all of this and you still have not received your refund yet, please contact us at <strong>support@sakshamfashion.com</strong>.</p>
                </section>

                <section className={styles.section}>
                    <h2>Sale Items</h2>
                    <p>Only regular priced items may be refunded. Sale items are final sale and cannot be refunded unless they are defective or damaged upon arrival.</p>
                </section>

                <section className={styles.section}>
                    <h2>Shipping Costs</h2>
                    <p>You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable. If you receive a refund, the cost of initial shipping will be deducted from your refund.</p>
                </section>
            </div>
        </div>
    );
}

export default RefundPolicy;
