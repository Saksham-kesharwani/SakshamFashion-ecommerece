import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../Context/AuthContext';
import axiosClient from '../../api/axiosClient';
import styles from './UserAuth.module.css';
import { toast } from 'react-toastify';

function UserAuth() {
    // Component States
    // step 1: phone input, step 2: otp input, step 3: registration (if new)
    const [step, setStep] = useState(1);

    // User Data State
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    // Auth metadata
    const [userExists, setUserExists] = useState(false);

    // Status UI State
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { handleAuthentication } = useAuth();
    const navigate = useNavigate();

    // Handlers
    const handlePhoneChange = (e) => {
        const val = e.target.value;
        if (/^\d*$/.test(val)) {
            setPhone(val);
            setError('');
        }
    };

    const handleOtpChange = (e) => {
        const val = e.target.value;
        if (/^\d*$/.test(val)) {
            setOtp(val);
            setError('');
        }
    };

    const resetFlow = () => {
        setStep(1);
        setOtp('');
        setError('');
        setUserExists(false);
    };

    // Step Submissions
    const submitPhone = async (e) => {
        e.preventDefault();
        if (phone.length < 10) {
            return setError('Please enter a valid 10-digit mobile number');
        }

        setIsLoading(true);
        setError('');

        try {
            const res = await axiosClient.post('/auth/request-otp', { phone });
            // The backend returns if the user exists
            setUserExists(res.data.exists);
            setStep(2); // Move to OTP entry
            toast.success("OTP Sent Successfully");
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send OTP. Please try again.');
            toast.error("Failed to send OTP. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const submitOtp = async (e) => {
        e.preventDefault();
        if (otp.length !== 6) {
            return setError('Please enter the 6-digit OTP');
        }

        setIsLoading(true);
        setError('');

        try {
            const res = await axiosClient.post('/auth/verify-otp-login', { phone, otp });
            
            if (res.data.newUser) {
                // Verified but user doesn't exist - move to registration
                setStep(3);
                toast.success("Looks like you are new here, Please Complete Registration");
            } else {
                // Existing user - login
                handleAuthentication(res.data.user, res.data.token);
                navigate('/');
                toast.success("Login Successfull");
            }
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid OTP');
        } finally {
            setIsLoading(false);
        }
    };

    const submitRegistration = async (e) => {
        e.preventDefault();
        if (!name.trim()) return setError('Full name is required');
        if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) return setError('Valid email is required');

        setIsLoading(true);
        setError('');

        try {
            const res = await axiosClient.post('/auth/register', {
                name,
                email,
                phone,
                otp
            });
            handleAuthentication(res.data.user, res.data.token);
            navigate('/');
            toast.success("Registration Successfull");
        } catch (err) {
            setError(err.response?.data?.message || 'Registration failed');
            toast.error("Registration Failed");
        } finally {
            setIsLoading(false);
        }
    };

    // Render logic per step
    const renderStep1 = () => (
        <form className={styles.form} onSubmit={submitPhone} noValidate>
            <div className={styles.inputGroup}>
                <div className={`${styles.phoneInputContainer} ${error ? styles.errorContainer : ''}`}>
                    <div className={styles.countryCode}>+91</div>
                    <input
                        type="tel"
                        placeholder="Mobile Number"
                        value={phone}
                        onChange={handlePhoneChange}
                        className={styles.phoneInput}
                        maxLength="10"
                        autoFocus
                    />
                </div>
            </div>
            {error && <div className={styles.errorMessage}>{error}</div>}

            <p className={styles.termsText}>
                By continuing, I agree to the <a href="#">Terms of Use</a> & <a href="#">Privacy Policy</a>
            </p>

            <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                {isLoading ? 'Requesting OTP...' : 'Continue'}
            </button>
        </form>
    );

    const renderStep2 = () => (
        <form className={styles.form} onSubmit={submitOtp} noValidate>
            <p className={styles.infoText}>
                Enter the 6-digit OTP sent to <strong>+91 {phone}</strong>
                <button type="button" onClick={resetFlow} className={styles.editBtn}>Edit</button>
            </p>

            <div className={styles.inputGroup}>
                <input
                    type="text"
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={handleOtpChange}
                    className={`${styles.phoneInput} ${styles.fullWidthInput} ${styles.otpInput}`}
                    maxLength="6"
                    autoFocus
                />
            </div>
            {error && <div className={styles.errorMessage}>{error}</div>}

            <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                {isLoading ? 'Verifying...' : (userExists ? 'Login' : 'Verify & Continue')}
            </button>

            <div className={styles.resendText}>
                Didn't receive code? <button type="button" onClick={submitPhone} className={styles.textBtn} disabled={isLoading}>Resend OTP</button>
            </div>
        </form>
    );

    const renderStep3 = () => (
        <form className={styles.form} onSubmit={submitRegistration} noValidate>
            <p className={styles.infoText}>Almost there! Please provide your details to complete registration.</p>

            <div className={styles.inputGroup}>
                <input
                    type="text"
                    placeholder="Full Name"
                    value={name}
                    onChange={(e) => { setName(e.target.value); setError(''); }}
                    className={`${styles.phoneInput} ${styles.fullWidthInput}`}
                    autoFocus
                />
            </div>
            <div className={styles.inputGroup}>
                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => { setEmail(e.target.value); setError(''); }}
                    className={`${styles.phoneInput} ${styles.fullWidthInput}`}
                />
            </div>
            {error && <div className={styles.errorMessage}>{error}</div>}

            <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                {isLoading ? 'Creating Account...' : 'Finish Signup'}
            </button>
        </form>
    );

    return (
        <div className={styles.background}>
            <div className={styles.mainArea}>
                <div className={styles.authContainer}>
                    <div className={styles.header}>
                        <h2 className={styles.title}>Login <span style={{ fontWeight: 400 }}>or</span> Signup</h2>
                        <p className={styles.subtitle}>
                            {step === 1 && "Please enter your mobile number to continue"}
                            {step === 2 && "Verification Required"}
                            {step === 3 && "Complete your setup"}
                        </p>
                    </div>

                    {step === 1 && renderStep1()}
                    {step === 2 && renderStep2()}
                    {step === 3 && renderStep3()}

                    {step === 1 && (
                        <div className={styles.helpText}>
                            Having trouble logging in? <a href="#">Get help</a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default UserAuth;