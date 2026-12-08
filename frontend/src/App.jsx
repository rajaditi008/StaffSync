import { useState } from 'react'
import axios from 'axios'
import './App.css'

import EmployeeDashboard from './pages/employee/EmployeeDashboard'
import HRDashboard from './pages/hr/HRDashboard'
import ManagerDashboard from './pages/manager/ManagerDashboard'

function App() {

    const [isRegister, setIsRegister] = useState(false)

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    // Restore logged-in user after page refresh
    const [user, setUser] = useState(() => {
        try {
            const savedUser = sessionStorage.getItem('user')
            return savedUser ? JSON.parse(savedUser) : null
        } catch (error) {
            sessionStorage.removeItem('user')
            return null
        }
    })

    async function handleSubmit(e) {

        e.preventDefault()
        setMessage('')

        if (isRegister && password !== confirmPassword) {
            setMessage('Passwords do not match!')
            return
        }

        try {

            setLoading(true)

            if (isRegister) {

                const response = await axios.post(
                    'http://https://staffsync-23t6.onrender.com/api/auth/register',
                    {
                        name,
                        email,
                        password
                    }
                )

                setMessage(response.data.message)
                setIsRegister(false)

                setName('')
                setPassword('')
                setConfirmPassword('')
                setShowPassword(false)
                setShowConfirmPassword(false)

            } else {

                const response = await axios.post(
                    'http://https://staffsync-23t6.onrender.com/api/auth/login',
                    {
                        email,
                        password
                    }
                )

                // Save token and user information
                sessionStorage.setItem('token', response.data.token)
                sessionStorage.setItem(
                    'user',
                    JSON.stringify(response.data.user)
                )

                setUser(response.data.user)

            }

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                'Something went wrong. Please try again.'
            )

        } finally {

            setLoading(false)

        }

    }

    function switchPage() {

        setIsRegister(!isRegister)
        setMessage('')
        setPassword('')
        setConfirmPassword('')
        setShowPassword(false)
        setShowConfirmPassword(false)

    }

    function handleLogout() {

        // Clear saved login information
        sessionStorage.removeItem('token')
        sessionStorage.removeItem('user')

        setUser(null)

        setEmail('')
        setPassword('')
        setMessage('')
        setShowPassword(false)
        setShowConfirmPassword(false)

    }

    // Show dashboard after login or page refresh
    if (user) {

        if (user.role === 'Employee') {
            return <EmployeeDashboard user={user} onLogout={handleLogout} />
        }

        if (user.role === 'HR') {
            return <HRDashboard user={user} onLogout={handleLogout} />
        }

        if (user.role === 'Manager') {
            return <ManagerDashboard user={user} onLogout={handleLogout} />
        }

        return <h2>Dashboard for {user.role} is coming soon!</h2>

    }

    return (

        <div className="auth-page">

            {/* Left Branding Panel */}
            <section className="auth-brand-panel">

                <div className="auth-brand-content">

                    <div className="auth-logo">
                        <span className="auth-logo-icon">S</span>
                        <span>StaffSync</span>
                    </div>

                    <div className="auth-brand-message">

                        <span className="auth-eyebrow">
                            HUMAN RESOURCE MANAGEMENT
                        </span>

                        <h1>
                            People first.
                            <br />
                            Work smarter.
                        </h1>

                        <p>
                            One connected workspace to manage people,
                            simplify everyday HR tasks and help teams
                            work better together.
                        </p>

                    </div>

                    {/* Decorative Dashboard Illustration */}
                    <div className="auth-visual">

                        <div className="auth-visual-orbit orbit-one"></div>
                        <div className="auth-visual-orbit orbit-two"></div>

                        <div className="auth-visual-card">

                            <div className="auth-visual-card-header">
                                <div>
                                    <span className="auth-visual-dot"></span>
                                    <span>StaffSync Workspace</span>
                                </div>
                                <span className="auth-visual-menu">•••</span>
                            </div>

                            <div className="auth-visual-welcome">
                                Your team, connected.
                            </div>

                            <div className="auth-visual-stats">

                                <div className="auth-visual-stat">
                                    <span className="stat-symbol">♙</span>
                                    <div>
                                        <strong>People</strong>
                                        <small>Employee records</small>
                                    </div>
                                </div>

                                <div className="auth-visual-stat">
                                    <span className="stat-symbol">✓</span>
                                    <div>
                                        <strong>Attendance</strong>
                                        <small>Daily tracking</small>
                                    </div>
                                </div>

                                <div className="auth-visual-stat">
                                    <span className="stat-symbol">▤</span>
                                    <div>
                                        <strong>Leave</strong>
                                        <small>Request management</small>
                                    </div>
                                </div>

                            </div>

                        </div>

                        <div className="auth-floating-badge">
                            <span>✦</span>
                            Better teamwork starts here
                        </div>

                    </div>

                    <div className="auth-brand-footer">
                        © 2026 StaffSync. All rights reserved.
                    </div>

                </div>

            </section>

            {/* Right Authentication Panel */}
            <section className="auth-form-panel">

                <div className="auth-form-wrapper">

                    <div className="auth-mobile-logo">
                        <span className="auth-logo-icon">S</span>
                        <span>StaffSync</span>
                    </div>

                    <div className="auth-form-heading">

                        <span className="auth-form-eyebrow">
                            {isRegister ? 'GET STARTED' : 'WELCOME TO STAFFSYNC'}
                        </span>

                        <h2>
                            {isRegister
                                ? 'Create your account'
                                : 'Welcome back'}
                        </h2>

                        <p>
                            {isRegister
                                ? 'Enter your details to create your account.'
                                : 'Sign in to continue to your workspace.'}
                        </p>

                    </div>

                    <form className="auth-form" onSubmit={handleSubmit}>

                        {isRegister && (
                            <div className="auth-field">

                                <label htmlFor="fullName">
                                    Full Name
                                </label>

                                <input
                                    id="fullName"
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    autoComplete="name"
                                    required
                                />

                            </div>
                        )}

                        <div className="auth-field">

                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="email"
                                required
                            />

                        </div>

                        {/* Password Field */}
                        <div className="auth-field">

                            <label htmlFor="password">
                                Password
                            </label>

                            <div className="auth-password-input-wrap">

                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoComplete={
                                        isRegister ? 'new-password' : 'current-password'
                                    }
                                    required
                                />

                                <button
                                    type="button"
                                    className="auth-password-toggle"
                                    onClick={() => setShowPassword(!showPassword)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >

                                    {showPassword ? (

                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M3 3l18 18" />
                                            <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                                            <path d="M9.9 5.2A11 11 0 0 1 12 5c5 0 9 7 9 7a15 15 0 0 1-3 3.8" />
                                            <path d="M6.2 6.2C3.5 8 2 12 2 12s4 7 10 7a10 10 0 0 0 4-.8" />
                                        </svg>

                                    ) : (

                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>

                                    )}

                                </button>

                            </div>

                        </div>

                        {/* Confirm Password Field */}
                        {isRegister && (
                            <div className="auth-field">

                                <label htmlFor="confirmPassword">
                                    Confirm Password
                                </label>

                                <div className="auth-password-input-wrap">

                                    <input
                                        id="confirmPassword"
                                        type={showConfirmPassword ? 'text' : 'password'}
                                        placeholder="Confirm your password"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        autoComplete="new-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="auth-password-toggle"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        aria-label={
                                            showConfirmPassword
                                                ? 'Hide confirm password'
                                                : 'Show confirm password'
                                        }
                                    >

                                        {showConfirmPassword ? (

                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M3 3l18 18" />
                                                <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                                                <path d="M9.9 5.2A11 11 0 0 1 12 5c5 0 9 7 9 7a15 15 0 0 1-3 3.8" />
                                                <path d="M6.2 6.2C3.5 8 2 12 2 12s4 7 10 7a10 10 0 0 0 4-.8" />
                                            </svg>

                                        ) : (

                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                            >
                                                <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
                                                <circle cx="12" cy="12" r="3" />
                                            </svg>

                                        )}

                                    </button>

                                </div>

                            </div>
                        )}

                        <button
                            className="auth-submit-button"
                            type="submit"
                            disabled={loading}
                        >
                            {loading
                                ? 'Please wait...'
                                : isRegister
                                    ? 'Create Account'
                                    : 'Sign In'}

                            {!loading && (
                                <span className="auth-button-arrow">→</span>
                            )}
                        </button>

                        {message && (
                            <p
                                className="auth-message"
                                role="status"
                            >
                                {message}
                            </p>
                        )}

                    </form>

                    <div className="auth-switch">

                        {isRegister
                            ? 'Already have an account?'
                            : "Don't have an account?"}

                        <button
                            type="button"
                            onClick={switchPage}
                        >
                            {isRegister ? 'Sign in' : 'Create account'}
                        </button>

                    </div>

                    <p className="auth-security-note">
                        <span>♢</span>
                        Your workspace is designed to keep your
                        information secure.
                    </p>

                </div>

            </section>

        </div>

    )

}

export default App