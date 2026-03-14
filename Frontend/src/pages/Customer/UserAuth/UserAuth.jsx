import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../Context/AuthContext';
import axiosClient from '../../../api/axiosClient';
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
    const [password, setPassword] = useState('');

    // Flow State
    const [usePassword, setUsePassword] = useState(false);
    const [isResetFlow, setIsResetFlow] = useState(false);

    // Auth metadata
    const [userExists, setUserExists] = useState(false);

    // Status UI State
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isOtpRequested, setIsOtpRequested] = useState(false);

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
        setIsOtpRequested(false);
        setIsResetFlow(false);
        setPassword('');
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
            // Updated call: only check if user exists, don't request OTP yet
            const res = await axiosClient.post('/auth/check-phone', { phone });
            setUserExists(res.data.exists);

            if (res.data.exists) {
                setUsePassword(true);
            } else {
                setUsePassword(false);
            }

            setStep(2); // Move to password/OTP entry
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to check number. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSendOtp = async () => {
        setIsLoading(true);
        setError('');
        try {
            await axiosClient.post('/auth/request-otp', { phone });
            setIsOtpRequested(true);
            toast.success("OTP Sent Successfully");
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to send OTP');
            toast.error("Failed to send OTP");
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
            const res = await axiosClient.post('/auth/verify-otp-login', {
                phone,
                otp,
                isReset: isResetFlow
            });

            if (res.data.newUser) {
                // Verified but user doesn't exist - move to registration
                setStep(3);
                toast.success("Looks like you are new here, Please Complete Registration");
            } else if (isResetFlow) {
                // Verified for reset flow - move to reset password step
                setStep(4);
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

    const submitResetPassword = async (e) => {
        e.preventDefault();
        if (!password) return setError('Please enter a new password');
        if (password.length < 6) return setError('Password must be at least 6 characters');

        setIsLoading(true);
        setError('');

        try {
            await axiosClient.post('/auth/reset-password', { phone, otp, newPassword: password });
            toast.success("Password reset successful. Please login now.");
            setStep(1);
            setUsePassword(true);
            setOtp('');
            setIsResetFlow(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to reset password');
        } finally {
            setIsLoading(false);
        }
    };

    const submitPasswordLogin = async (e) => {
        e.preventDefault();
        if (!password) return setError('Please enter your password');

        setIsLoading(true);
        setError('');

        try {
            const res = await axiosClient.post('/auth/login-password', { phone, password });
            handleAuthentication(res.data.user, res.data.token);
            navigate('/');
            toast.success("Login Successfull");
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid password');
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
                otp,
                password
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
        <form className={styles.form} onSubmit={isOtpRequested ? submitOtp : (e) => e.preventDefault()} noValidate>
            <p className={styles.infoText}>
                {isOtpRequested
                    ? `Enter the 6-digit OTP sent to +91 ${phone}`
                    : `We need to verify your phone number +91 ${phone}`}
                <button type="button" onClick={resetFlow} className={styles.editBtn}>Edit</button>
            </p>

            {isOtpRequested ? (
                <>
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
                        Didn't receive code? <button type="button" onClick={handleSendOtp} className={styles.textBtn} disabled={isLoading}>Resend OTP</button>
                    </div>
                </>
            ) : (
                <>
                    {error && <div className={styles.errorMessage}>{error}</div>}
                    <button type="button" onClick={handleSendOtp} className={styles.submitBtn} disabled={isLoading}>
                        {isLoading ? 'Sending...' : 'Send OTP'}
                    </button>
                </>
            )}

            {userExists && (
                <div className={styles.resendText}>
                    <button type="button" onClick={() => { setUsePassword(true); setError(''); }} className={styles.textBtn}>
                        Login with Password
                    </button>
                </div>
            )}
        </form>
    );

    const renderPasswordLogin = () => (
        <form className={styles.form} onSubmit={submitPasswordLogin} noValidate>
            <p className={styles.infoText}>
                Logging in to <strong>+91 {phone}</strong>
                <button type="button" onClick={resetFlow} className={styles.editBtn}>Edit</button>
            </p>

            <div className={styles.inputGroup}>
                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    className={`${styles.phoneInput} ${styles.fullWidthInput}`}
                    autoFocus
                />
            </div>
            {error && <div className={styles.errorMessage}>{error}</div>}

            <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                {isLoading ? 'Logging In...' : 'Login'}
            </button>

            <div className={styles.resendText}>
                <button type="button" onClick={() => { setIsResetFlow(true); setUsePassword(false); handleSendOtp(); }} className={styles.textBtn} disabled={isLoading}>
                    Forgot password?
                </button>
            </div>

            <div className={styles.resendText}>
                <button type="button" onClick={() => { setUsePassword(false); handleSendOtp(); }} className={styles.textBtn} disabled={isLoading}>
                    {isLoading ? 'Requesting...' : 'Login with OTP'}
                </button>
            </div>
        </form>
    );

    const renderStep4 = () => (
        <form className={styles.form} onSubmit={submitResetPassword} noValidate>
            <p className={styles.infoText}>OTP Verified! Please enter your new password below.</p>

            <div className={styles.inputGroup}>
                <input
                    type="password"
                    placeholder="New Password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    className={`${styles.phoneInput} ${styles.fullWidthInput}`}
                    autoFocus
                />
            </div>
            {error && <div className={styles.errorMessage}>{error}</div>}

            <button type="submit" className={styles.submitBtn} disabled={isLoading}>
                {isLoading ? 'Resetting...' : 'Reset Password & Login'}
            </button>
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
            <div className={styles.inputGroup}>
                <input
                    type="password"
                    placeholder="Create Password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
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
                            {step === 2 && (usePassword ? "Enter your password to continue" : "Verification Required")}
                            {step === 3 && "Complete your setup"}
                            {step === 4 && "Reset Password"}
                        </p>
                    </div>

                    {step === 1 && renderStep1()}
                    {step === 2 && (usePassword ? renderPasswordLogin() : renderStep2())}
                    {step === 3 && renderStep3()}
                    {step === 4 && renderStep4()}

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