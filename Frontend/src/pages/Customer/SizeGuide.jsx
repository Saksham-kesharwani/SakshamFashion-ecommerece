import React from 'react';
import styles from './PolicyPage.module.css';

function SizeGuide() {
    return (
        <div className={styles.policyPage}>
            <div className={styles.container}>
                <h1>Size Guide</h1>
                <p className={styles.lastUpdated}>Ensure the perfect fit every time.</p>

                <section className={styles.section}>
                    <h2>Mens Shirts & T-Shirts</h2>
                    <p>All measurements are in inches. For best results, measure over undergarments.</p>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Size</th>
                                <th>Chest</th>
                                <th>Waist</th>
                                <th>Shoulder</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>S</td>
                                <td>36-38</td>
                                <td>30-32</td>
                                <td>17.5</td>
                            </tr>
                            <tr>
                                <td>M</td>
                                <td>38-40</td>
                                <td>32-34</td>
                                <td>18.0</td>
                            </tr>
                            <tr>
                                <td>L</td>
                                <td>40-42</td>
                                <td>34-36</td>
                                <td>18.5</td>
                            </tr>
                            <tr>
                                <td>XL</td>
                                <td>42-44</td>
                                <td>36-38</td>
                                <td>19.0</td>
                            </tr>
                            <tr>
                                <td>XXL</td>
                                <td>44-46</td>
                                <td>38-40</td>
                                <td>19.5</td>
                            </tr>
                        </tbody>
                    </table>
                </section>

                <section className={styles.section}>
                    <h2>Mens Jeans & Trousers</h2>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Size</th>
                                <th>Waist (Inches)</th>
                                <th>Hip (Inches)</th>
                                <th>Length (Inches)</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>30</td>
                                <td>30</td>
                                <td>36</td>
                                <td>40</td>
                            </tr>
                            <tr>
                                <td>32</td>
                                <td>32</td>
                                <td>38</td>
                                <td>41</td>
                            </tr>
                            <tr>
                                <td>34</td>
                                <td>34</td>
                                <td>40</td>
                                <td>42</td>
                            </tr>
                            <tr>
                                <td>36</td>
                                <td>36</td>
                                <td>42</td>
                                <td>42</td>
                            </tr>
                        </tbody>
                    </table>
                </section>

                <section className={styles.section}>
                    <h2>How to Measure</h2>
                    <p><strong>Chest:</strong> Measure around the fullest part of your chest, keeping the tape horizontal.</p>
                    <p><strong>Waist:</strong> Measure around your natural waistline, where your belt usually sits.</p>
                    <p><strong>Shoulder:</strong> Measure from one shoulder point to the other across the back.</p>
                </section>
            </div>
        </div>
    );
}

export default SizeGuide;
