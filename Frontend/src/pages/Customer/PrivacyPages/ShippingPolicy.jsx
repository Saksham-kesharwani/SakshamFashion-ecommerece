import React from 'react';
import styles from './PolicyPage.module.css';

function ShippingPolicy() {
    return (
        <div className={styles.policyPage}>
            <div className={styles.container}>
                <h1>Shipping Policy</h1>
                <p className={styles.lastUpdated}>Last Updated: October 2023</p>

                <section className={styles.section}>
                    <h2>Order Processing</h2>
                    <p>All orders are processed within 1-2 business days. Orders are not shipped or delivered on weekends or holidays.</p>
                    <p>If we are experiencing a high volume of orders, shipments may be delayed by a few days. Please allow additional days in transit for delivery. If there will be a significant delay in shipment of your order, we will contact you via email or telephone.</p>
                </section>

                <section className={styles.section}>
                    <h2>Shipping Rates & Delivery Estimates</h2>
                    <p>Shipping charges for your order will be calculated and displayed at checkout.</p>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Shipment Method</th>
                                <th>Estimated Delivery Time</th>
                                <th>Shipping Cost</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Standard Shipping</td>
                                <td>5-7 business days</td>
                                <td>₹99 (Free above ₹2000)</td>
                            </tr>
                            <tr>
                                <td>Express Shipping</td>
                                <td>2-3 business days</td>
                                <td>₹199</td>
                            </tr>
                        </tbody>
                    </table>
                    <p className={styles.note}>* Delivery delays can occasionally occur due to unforeseen circumstances.</p>
                </section>

                <section className={styles.section}>
                    <h2>Shipment Confirmation & Order Tracking</h2>
                    <p>You will receive a Shipment Confirmation email once your order has shipped containing your tracking number(s). The tracking number will be active within 24 hours.</p>
                </section>

                <section className={styles.section}>
                    <h2>Damages</h2>
                    <p>Saksham Fashion is not liable for any products damaged or lost during shipping. If you received your order damaged, please contact the shipment carrier to file a claim.</p>
                    <p>Please save all packaging materials and damaged goods before filing a claim.</p>
                </section>
            </div>
        </div>
    );
}

export default ShippingPolicy;
