
import { useState, useEffect } from 'react'
import axios from 'axios'
import './ManagerDashboard.css'

function ManagerDashboard({ user, onLogout }) {
    const [leaves, setLeaves] = useState([])
    const [trainings, setTrainings] = useState([])
    const [announcements, setAnnouncements] = useState([])

    const [message, setMessage] = useState('')
    const [editingId, setEditingId] = useState(null)

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [trainer, setTrainer] = useState('')
    const [date, setDate] = useState('')
    const [duration, setDuration] = useState('')

    const getToken = () => sessionStorage.getItem('token')

    const fetchLeaves = async () => {
        try {
            const response = await axios.get(
                'http://https://staffsync-23t6.onrender.com/api/leave/manager/all',
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            )
            setLeaves(response.data.leaves)
        } catch (error) {
            console.log(
                'Leave Fetch Error:',
                error.response?.data || error.message
            )
        }
    }

    const fetchTrainings = async () => {
        try {
            const response = await axios.get(
                'http://https://staffsync-23t6.onrender.com/api/training',
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            )
            setTrainings(response.data.trainings)
        } catch (error) {
            console.log(
                'Training Fetch Error:',
                error.response?.data || error.message
            )
        }
    }

    const fetchAnnouncements = async () => {
        try {
            const response = await axios.get(
                'http://https://staffsync-23t6.onrender.com/api/announcements',
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            )
            setAnnouncements(response.data.announcements)
        } catch (error) {
            console.log(
                'Announcement Fetch Error:',
                error.response?.data || error.message
            )
        }
    }

    const createTraining = async (e) => {
        e.preventDefault()

        try {
            const trainingData = {
                title,
                description,
                trainer,
                date,
                duration
            }

            let response

            if (editingId) {
                response = await axios.put(
                    `http://https://staffsync-23t6.onrender.com/api/training/${editingId}`,
                    trainingData,
                    {
                        headers: {
                            Authorization: `Bearer ${getToken()}`
                        }
                    }
                )
            } else {
                response = await axios.post(
                    'http://https://staffsync-23t6.onrender.com/api/training',
                    trainingData,
                    {
                        headers: {
                            Authorization: `Bearer ${getToken()}`
                        }
                    }
                )
            }

            setMessage(response.data.message)
            setTitle('')
            setDescription('')
            setTrainer('')
            setDate('')
            setDuration('')
            setEditingId(null)

            fetchTrainings()
        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Something went wrong'
            )
        }
    }

    const handleEdit = (training) => {
        setEditingId(training._id)
        setTitle(training.title)
        setDescription(training.description)
        setTrainer(training.trainer)
        setDate(training.date)
        setDuration(training.duration)
        setMessage('')

        setTimeout(() => {
            document.getElementById('training')?.scrollIntoView({
                behavior: 'smooth'
            })
        }, 100)
    }

    const cancelEdit = () => {
        setEditingId(null)
        setTitle('')
        setDescription('')
        setTrainer('')
        setDate('')
        setDuration('')
        setMessage('')
    }

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this training program?'
        )

        if (!confirmDelete) return

        try {
            const response = await axios.delete(
                `http://https://staffsync-23t6.onrender.com/api/training/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            )

            setMessage(response.data.message)

            if (editingId === id) {
                cancelEdit()
            }

            fetchTrainings()
        } catch (error) {
            setMessage(
                error.response?.data?.message || 'Something went wrong'
            )
        }
    }

    useEffect(() => {
        fetchLeaves()
        fetchTrainings()
        fetchAnnouncements()
    }, [])

    const pendingLeaves = leaves.filter(
        (leave) => leave.status?.toLowerCase() === 'pending'
    ).length

    return (
        <div className="manager-dashboard">

            <aside className="manager-sidebar">
                <div className="manager-sidebar-brand">
                    <div className="manager-sidebar-logo">S</div>

                    <div className="manager-sidebar-brand-text">
                        <h2>StaffSync</h2>
                        <p>Manager Portal</p>
                    </div>
                </div>

                <div className="manager-sidebar-divider"></div>

                <nav className="manager-sidebar-nav">
                    <p className="manager-sidebar-label">WORKSPACE</p>

                    <a href="#overview" className="manager-sidebar-link" title="Dashboard">
                        <span className="manager-sidebar-icon">⌂</span>
                        <span className="manager-sidebar-link-text">Dashboard</span>
                    </a>

                    <a href="#leaves" className="manager-sidebar-link" title="Leave Requests">
                        <span className="manager-sidebar-icon">▣</span>
                        <span className="manager-sidebar-link-text">Leave Requests</span>
                    </a>

                    <a href="#training" className="manager-sidebar-link" title="Training Programs">
                        <span className="manager-sidebar-icon">▤</span>
                        <span className="manager-sidebar-link-text">Training Programs</span>
                    </a>

                    <a href="#announcements" className="manager-sidebar-link" title="Announcements">
                        <span className="manager-sidebar-icon">◉</span>
                        <span className="manager-sidebar-link-text">Announcements</span>
                    </a>
                </nav>

                <div className="manager-sidebar-bottom">
                    <div className="manager-sidebar-user">
                        <div className="manager-sidebar-user-info">
                            <strong>{user?.name || 'Manager'}</strong>
                            <span>Manager</span>
                        </div>
                    </div>

                    <button
                        className="manager-sidebar-logout"
                        onClick={onLogout}
                        title="Logout"
                    >
                        <span className="manager-sidebar-icon">↪</span>
                        <span className="manager-sidebar-link-text">Logout</span>
                    </button>
                </div>
            </aside>

            <main className="manager-content">

                <header className="manager-topbar">
                    <div>
                        <span className="manager-page-label">WORKSPACE / OVERVIEW</span>
                        <h1>Manager Dashboard</h1>
                        <p>Welcome back, {user?.name || 'Manager'}!</p>
                    </div>

                    <div className="manager-topbar-profile">
                        <span>{user?.name || 'Manager'}</span>
                        <small>Manager</small>
                    </div>
                </header>

                <section className="manager-cards" id="overview">
                    <div className="manager-card">
                        <div className="manager-card-top">
                            <span className="manager-card-caption">PENDING LEAVES</span>
                            <span className="manager-card-icon">◷</span>
                        </div>
                        <h2>{pendingLeaves}</h2>
                        <p>Awaiting HR decision</p>
                    </div>

                    <div className="manager-card">
                        <div className="manager-card-top">
                            <span className="manager-card-caption">TOTAL LEAVE REQUESTS</span>
                            <span className="manager-card-icon">▤</span>
                        </div>
                        <h2>{leaves.length}</h2>
                        <p>Employee applications</p>
                    </div>

                    <div className="manager-card">
                        <div className="manager-card-top">
                            <span className="manager-card-caption">TRAINING PROGRAMS</span>
                            <span className="manager-card-icon">▣</span>
                        </div>
                        <h2>{trainings.length}</h2>
                        <p>Available programs</p>
                    </div>
                </section>

                <section className="manager-section" id="leaves">
                    <div className="manager-section-heading">
                        <div>
                            <h2>Employee Leave Requests</h2>
                            <p>Review employee leave applications and their current status</p>
                        </div>
                        <span className="manager-section-count">
                            {leaves.length} Requests
                        </span>
                    </div>

                    {leaves.length === 0 ? (
                        <p className="manager-empty-state">No leave requests found.</p>
                    ) : (
                        <div className="manager-table-container">
                            <table className="manager-table">
                                <thead>
                                    <tr>
                                        <th>Employee</th>
                                        <th>Email</th>
                                        <th>Start Date</th>
                                        <th>End Date</th>
                                        <th>Reason</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {leaves.map((leave) => (
                                        <tr key={leave._id}>
                                            <td className="manager-employee-name">
                                                {leave.user?.name || 'Unknown'}
                                            </td>
                                            <td>{leave.user?.email || 'N/A'}</td>
                                            <td>{leave.startDate}</td>
                                            <td>{leave.endDate}</td>
                                            <td className="manager-reason-cell">
                                                {leave.reason}
                                            </td>
                                            <td>
                                                <span className={`manager-status ${leave.status?.toLowerCase()}`}>
                                                    {leave.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>

                <section className="manager-section" id="training">
                    <div className="manager-section-heading">
                        <div>
                            <h2>Training & Development</h2>
                            <p>Create and manage employee training programs</p>
                        </div>
                        <span className="manager-section-count">
                            {trainings.length} Programs
                        </span>
                    </div>

                    <div className="manager-training-editor">
                        <h3>
                            {editingId ? 'Edit Training Program' : 'Create New Training Program'}
                        </h3>

                        {message && (
                            <p className="manager-feedback-message">{message}</p>
                        )}

                        <form className="manager-training-form" onSubmit={createTraining}>
                            <div className="manager-form-grid">
                                <div className="manager-form-group manager-full-width">
                                    <label>Training Title</label>
                                    <input
                                        type="text"
                                        placeholder="Enter training title"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="manager-form-group manager-full-width">
                                    <label>Description</label>
                                    <textarea
                                        placeholder="Enter training description"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="manager-form-group">
                                    <label>Trainer Name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter trainer name"
                                        value={trainer}
                                        onChange={(e) => setTrainer(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="manager-form-group">
                                    <label>Training Date</label>
                                    <input
                                        type="date"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="manager-form-group">
                                    <label>Duration</label>
                                    <input
                                        type="text"
                                        placeholder="Example: 3 Days"
                                        value={duration}
                                        onChange={(e) => setDuration(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="manager-form-actions">
                                <button type="submit">
                                    {editingId ? 'Update Training Program' : 'Create Training Program'}
                                </button>

                                {editingId && (
                                    <button
                                        type="button"
                                        className="manager-secondary-button"
                                        onClick={cancelEdit}
                                    >
                                        Cancel Edit
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    <div className="manager-subsection">
                        <h3>Available Training Programs</h3>

                        {trainings.length === 0 ? (
                            <p className="manager-empty-state">No training programs available.</p>
                        ) : (
                            <div className="manager-training-list">
                                {trainings.map((training) => (
                                    <div className="manager-training-card" key={training._id}>
                                        <h3>{training.title}</h3>
                                        <p>{training.description}</p>

                                        <div className="manager-training-meta">
                                            <span><strong>Trainer:</strong> {training.trainer}</span>
                                            <span><strong>Date:</strong> {training.date}</span>
                                            <span><strong>Duration:</strong> {training.duration}</span>
                                        </div>

                                        <div className="manager-training-actions">
                                            <button
                                                type="button"
                                                onClick={() => handleEdit(training)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleDelete(training._id)}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </section>

                <section className="manager-section" id="announcements">
                    <div className="manager-section-heading">
                        <div>
                            <h2>Company Announcements</h2>
                            <p>Stay informed about the latest company updates</p>
                        </div>
                        <span className="manager-section-count">
                            {announcements.length} Updates
                        </span>
                    </div>

                    {announcements.length === 0 ? (
                        <p className="manager-empty-state">No announcements available right now.</p>
                    ) : (
                        <div className="manager-announcement-list">
                            {announcements.map((announcement) => (
                                <div
                                    className="manager-announcement-card"
                                    key={announcement._id}
                                >
                                    <h3>{announcement.title}</h3>
                                    <p>{announcement.message}</p>
                                    <small>
                                        Published by: {announcement.createdBy?.name || 'HR'}
                                    </small>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <footer className="manager-dashboard-footer">
                    StaffSync Manager Portal
                </footer>
            </main>
        </div>
    )
}

export default ManagerDashboard