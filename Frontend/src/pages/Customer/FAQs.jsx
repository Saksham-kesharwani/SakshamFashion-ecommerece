import React, { useState } from 'react';
import styles from './FAQs.module.css';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

function FAQs() {
    const [activeIndex, setActiveIndex] = useState(null);

    const faqData = [
        {
            category: "Ordering & Shipping",
            questions: [
                {
                    q: "How do I place an order?",
                    a: "Simply browse our products, add your favorites to the cart, and proceed to checkout. You'll need to provide your shipping details and choose a payment method."
                },
                {
                    q: "What are the shipping charges?",
                    a: "Standard shipping is ₹99, and it's free for orders above ₹2000. Express shipping is available for ₹199."
                },
                {
                    q: "How can I track my order?",
                    a: "Once your order is shipped, you'll receive an email with a tracking number. You can also track it directly from your 'My Orders' page in your account."
                }
            ]
        },
        {
            category: "Returns & Refunds",
            questions: [
                {
                    q: "What is your return policy?",
                    a: "We offer a 7-day return policy for unused items in their original packaging with tags attached."
                },
                {
                    q: "How long does it take to get a refund?",
                    a: "Refunds are typically processed within 5-10 business days after we receive and inspect your returned item."
                }
            ]
        },
        {
            category: "Products & Sizing",
            questions: [
                {
                    q: "How do I find my size?",
                    a: "Please refer to our Size Guide link at the bottom of the page for detailed measurement charts for all our apparel."
                },
                {
                    q: "Are the colors on the website accurate?",
                    a: "We strive to display products as accurately as possible, but colors may vary slightly depending on your screen settings."
                }
            ]
        }
    ];

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className={styles.faqPage}>
            <div className={styles.container}>
                <header className={styles.header}>
                    <h1>Frequently Asked Questions</h1>
                    <p>Everything you need to know about shopping with Saksham Fashion.</p>
                </header>

                <div className={styles.faqContent}>
                    {faqData.map((category, catIdx) => (
                        <div key={catIdx} className={styles.categorySection}>
                            <h2>{category.category}</h2>
                            <div className={styles.accordion}>
                                {category.questions.map((faq, faqIdx) => {
                                    const globalIdx = `${catIdx}-${faqIdx}`;
                                    const isOpen = activeIndex === globalIdx;
                                    return (
                                        <div key={faqIdx} className={`${styles.accordionItem} ${isOpen ? styles.open : ''}`}>
                                            <button 
                                                className={styles.question} 
                                                onClick={() => toggleAccordion(globalIdx)}
                                            >
                                                <span>{faq.q}</span>
                                                {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                                            </button>
                                            <div className={styles.answer}>
                                                <p>{faq.a}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.contactSupport}>
                    <h3>Still have questions?</h3>
                    <p>Can't find the answer you're looking for? Reach out to our customer support team.</p>
                    <button className={styles.contactBtn} onClick={() => window.location.href='/contact'}>
                        Contact Support
                    </button>
                </div>
            </div>
        </div>
    );
}

export default FAQs;
