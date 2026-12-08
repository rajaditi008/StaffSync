
import { useState, useEffect } from 'react'
import axios from 'axios'
import './HRDashboard.css'

function HRDashboard({ user, onLogout }) {

    const [employees, setEmployees] = useState([])
    const [leaves, setLeaves] = useState([])
    const [leaveMessage, setLeaveMessage] = useState('')
    const [attendance, setAttendance] = useState([])

    const [editingEmployeeId, setEditingEmployeeId] = useState(null)

    const [employeeForm, setEmployeeForm] = useState({
        name: '',
        email: '',
        department: '',
        designation: ''
    })

    const [employeeMessage, setEmployeeMessage] = useState('')

    const [announcements, setAnnouncements] = useState([])
    const [announcementTitle, setAnnouncementTitle] = useState('')
    const [announcementMessage, setAnnouncementMessage] = useState('')
    const [announcementStatus, setAnnouncementStatus] = useState('')
    const [editingAnnouncementId, setEditingAnnouncementId] = useState(null)

    const getToken = () => sessionStorage.getItem('token')

    const employeeList = employees.filter(
        employee => employee.role === 'Employee'
    )

    const pendingLeaves = leaves.filter(
        leave => leave.status === 'Pending'
    ).length

    const approvedLeaves = leaves.filter(
        leave => leave.status === 'Approved'
    ).length

    const fetchEmployees = async () => {
        try {
            const response = await axios.get(
                'http://https://staffsync-23t6.onrender.com/api/hr/employees',
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            )

            setEmployees(response.data.employees)
        } catch (error) {
            console.log(error)
        }
    }

    const handleEditEmployee = (employee) => {
        setEditingEmployeeId(employee._id)

        setEmployeeForm({
            name: employee.name,
            email: employee.email,
            department: employee.department || '',
            designation: employee.designation || ''
        })

        setEmployeeMessage('')

        setTimeout(() => {
            document.getElementById('employee-edit-form')?.scrollIntoView({
                behavior: 'smooth'
            })
        }, 100)
    }

    const cancelEmployeeEdit = () => {
        setEditingEmployeeId(null)

        setEmployeeForm({
            name: '',
            email: '',
            department: '',
            designation: ''
        })

        setEmployeeMessage('')
    }

    const updateEmployee = async (e) => {
        e.preventDefault()

        try {
            const response = await axios.put(
                `http://https://staffsync-23t6.onrender.com/api/hr/employees/${editingEmployeeId}`,
                employeeForm,
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            )

            setEditingEmployeeId(null)

            setEmployeeForm({
                name: '',
                email: '',
                department: '',
                designation: ''
            })

            setEmployeeMessage(response.data.message)
            fetchEmployees()

        } catch (error) {
            setEmployeeMessage(
                error.response?.data?.message ||
                'Unable to update employee'
            )
        }
    }

    const fetchLeaves = async () => {
        try {
            const response = await axios.get(
                'http://https://staffsync-23t6.onrender.com/api/hr/leaves',
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            )

            setLeaves(response.data.leaves)
        } catch (error) {
            console.log(error)
        }
    }

    const fetchAttendance = async () => {
        try {
            const response = await axios.get(
                'http://https://staffsync-23t6.onrender.com/api/attendance/all',
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            )

            setAttendance(response.data.attendance)
        } catch (error) {
            console.log(
                'Attendance Error:',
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
            console.log('Announcement Fetch Error:', error)
        }
    }

    const createAnnouncement = async (e) => {
        e.preventDefault()

        try {
            const announcementData = {
                title: announcementTitle,
                message: announcementMessage
            }

            let response

            if (editingAnnouncementId) {
                response = await axios.put(
                    `http://https://staffsync-23t6.onrender.com/api/announcements/${editingAnnouncementId}`,
                    announcementData,
                    {
                        headers: {
                            Authorization: `Bearer ${getToken()}`
                        }
                    }
                )
            } else {
                response = await axios.post(
                    'http://https://staffsync-23t6.onrender.com/api/announcements',
                    announcementData,
                    {
                        headers: {
                            Authorization: `Bearer ${getToken()}`
                        }
                    }
                )
            }

            setAnnouncementStatus(response.data.message)
            setAnnouncementTitle('')
            setAnnouncementMessage('')
            setEditingAnnouncementId(null)

            fetchAnnouncements()

        } catch (error) {
            setAnnouncementStatus(
                error.response?.data?.message ||
                'Unable to save announcement'
            )
        }
    }

    const handleEditAnnouncement = (announcement) => {
        setEditingAnnouncementId(announcement._id)
        setAnnouncementTitle(announcement.title)
        setAnnouncementMessage(announcement.message)
        setAnnouncementStatus('')

        document.getElementById('announcements')?.scrollIntoView({
            behavior: 'smooth'
        })
    }

    const cancelAnnouncementEdit = () => {
        setEditingAnnouncementId(null)
        setAnnouncementTitle('')
        setAnnouncementMessage('')
        setAnnouncementStatus('')
    }

    const handleDeleteAnnouncement = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this announcement?'
        )

        if (!confirmDelete) return

        try {
            const response = await axios.delete(
                `http://https://staffsync-23t6.onrender.com/api/announcements/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            )

            setAnnouncementStatus(response.data.message)

            if (editingAnnouncementId === id) {
                cancelAnnouncementEdit()
            }

            fetchAnnouncements()

        } catch (error) {
            setAnnouncementStatus(
                error.response?.data?.message ||
                'Unable to delete announcement'
            )
        }
    }

    const updateLeaveStatus = async (leaveId, status) => {
        try {
            const response = await axios.patch(
                `http://https://staffsync-23t6.onrender.com/api/hr/leaves/${leaveId}`,
                { status },
                {
                    headers: {
                        Authorization: `Bearer ${getToken()}`
                    }
                }
            )

            setLeaveMessage(response.data.message)
            fetchLeaves()

        } catch (error) {
            setLeaveMessage(
                error.response?.data?.message || 'Something went wrong'
            )
        }
    }

    useEffect(() => {
        fetchEmployees()
        fetchLeaves()
        fetchAttendance()
        fetchAnnouncements()
    }, [])

    return (
        <div className="hr-dashboard">

            {/* Sidebar */}
            <aside className="hr-sidebar">

                <div className="hr-sidebar-brand">
                    <div className="hr-sidebar-logo">S</div>
                    <span className="hr-sidebar-brand-text">StaffSync</span>
                </div>

                <div className="hr-sidebar-divider"></div>

                <nav className="hr-sidebar-nav">

                    <a href="#overview" className="hr-sidebar-link">
                        <span className="hr-sidebar-icon">⌂</span>
                        <span className="hr-sidebar-link-text">Dashboard</span>
                    </a>

                    <a href="#employees" className="hr-sidebar-link">
                        <span className="hr-sidebar-icon">♙</span>
                        <span className="hr-sidebar-link-text">Employees</span>
                    </a>

                    <a href="#leaves" className="hr-sidebar-link">
                        <span className="hr-sidebar-icon">▣</span>
                        <span className="hr-sidebar-link-text">Leave Requests</span>
                    </a>

                    <a href="#attendance" className="hr-sidebar-link">
                        <span className="hr-sidebar-icon">◷</span>
                        <span className="hr-sidebar-link-text">Attendance</span>
                    </a>

                    <a href="#announcements" className="hr-sidebar-link">
                        <span className="hr-sidebar-icon">▤</span>
                        <span className="hr-sidebar-link-text">Announcements</span>
                    </a>

                </nav>

                <div className="hr-sidebar-bottom">

                    <div className="hr-sidebar-user">
                        <div className="hr-sidebar-avatar">
                            {user?.name?.charAt(0)?.toUpperCase() || 'H'}
                        </div>

                        <div className="hr-sidebar-user-info">
                            <strong>{user?.name || 'HR User'}</strong>
                            <span>HR Portal</span>
                        </div>
                    </div>

                    <button
                        className="hr-sidebar-logout"
                        onClick={onLogout}
                    >
                        <span className="hr-sidebar-icon">⇥</span>
                        <span className="hr-sidebar-link-text">Logout</span>
                    </button>

                </div>

            </aside>

            {/* Main Content */}
            <main className="hr-content">

                {/* Top Header */}
                <header className="hr-topbar">
                    <div>
                        <span className="hr-page-label">HUMAN RESOURCES</span>
                        <h1>Dashboard Overview</h1>
                        <p>Welcome back, {user?.name || 'HR Manager'}. Here's what's happening today.</p>
                    </div>

                    <div className="hr-topbar-profile">
                        <div className="hr-profile-avatar">
                            {user?.name?.charAt(0)?.toUpperCase() || 'H'}
                        </div>
                        <div>
                            <strong>{user?.name || 'HR User'}</strong>
                            <span>HR Administrator</span>
                        </div>
                    </div>
                </header>

                {/* Overview */}
                <section id="overview" className="hr-overview-section">

                    <div className="hr-section-heading">
                        <div>
                            <h2>Overview</h2>
                            <p>A summary of your organization's workforce</p>
                        </div>
                    </div>

                    <div className="hr-cards">

                        <div className="hr-card">
                            <div className="hr-card-top">
                                <span className="hr-card-icon">♙</span>
                                <span className="hr-card-caption">WORKFORCE</span>
                            </div>
                            <h3>Total Employees</h3>
                            <h2>{employeeList.length}</h2>
                            <p>Registered employees</p>
                        </div>

                        <div className="hr-card">
                            <div className="hr-card-top">
                                <span className="hr-card-icon">▣</span>
                                <span className="hr-card-caption">REQUIRES ACTION</span>
                            </div>
                            <h3>Pending Leaves</h3>
                            <h2>{pendingLeaves}</h2>
                            <p>Requests awaiting review</p>
                        </div>

                        <div className="hr-card">
                            <div className="hr-card-top">
                                <span className="hr-card-icon">✓</span>
                                <span className="hr-card-caption">APPROVED</span>
                            </div>
                            <h3>Approved Leaves</h3>
                            <h2>{approvedLeaves}</h2>
                            <p>Approved leave requests</p>
                        </div>

                        <div className="hr-card">
                            <div className="hr-card-top">
                                <span className="hr-card-icon">◷</span>
                                <span className="hr-card-caption">RECORDS</span>
                            </div>
                            <h3>Attendance Records</h3>
                            <h2>{attendance.length}</h2>
                            <p>Total recorded check-ins</p>
                        </div>

                    </div>
                </section>

                {/* Employee Management */}
                <section className="hr-section" id="employees">

                    <div className="hr-section-heading">
                        <div>
                            <h2>Employee Management</h2>
                            <p>View and manage employee information</p>
                        </div>
                        <span className="hr-section-count">
                            {employeeList.length} Employees
                        </span>
                    </div>

                    {editingEmployeeId && (
                        <form
                            id="employee-edit-form"
                            className="employee-edit-form"
                            onSubmit={updateEmployee}
                        >
                            <h3>Edit Employee Details</h3>

                            <label>Name</label>
                            <input
                                type="text"
                                value={employeeForm.name}
                                onChange={e => setEmployeeForm({
                                    ...employeeForm,
                                    name: e.target.value
                                })}
                                required
                            />

                            <label>Email</label>
                            <input
                                type="email"
                                value={employeeForm.email}
                                onChange={e => setEmployeeForm({
                                    ...employeeForm,
                                    email: e.target.value
                                })}
                                required
                            />

                            <label>Department</label>
                            <input
                                type="text"
                                value={employeeForm.department}
                                onChange={e => setEmployeeForm({
                                    ...employeeForm,
                                    department: e.target.value
                                })}
                            />

                            <label>Designation</label>
                            <input
                                type="text"
                                value={employeeForm.designation}
                                onChange={e => setEmployeeForm({
                                    ...employeeForm,
                                    designation: e.target.value
                                })}
                            />

                            <div className="employee-edit-actions">
                                <button type="submit">Save Changes</button>
                                <button type="button" onClick={cancelEmployeeEdit}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    )}

                    {employeeMessage && (
                        <p className="employee-message">{employeeMessage}</p>
                    )}

                    <div className="employee-table-container">
                        <table className="employee-table">
                            <thead>
                                <tr>
                                    <th>Employee</th>
                                    <th>Email Address</th>
                                    <th>Role</th>
                                    <th>Department</th>
                                    <th>Designation</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {employeeList.length === 0 ? (
                                    <tr>
                                        <td colSpan="6">No employees found.</td>
                                    </tr>
                                ) : (
                                    employeeList.map(employee => (
                                        <tr key={employee._id}>
                                            <td>
                                                <div className="hr-table-person">
                                                    <div className="hr-table-avatar">
                                                        {employee.name?.charAt(0)?.toUpperCase()}
                                                    </div>
                                                    <strong>{employee.name}</strong>
                                                </div>
                                            </td>
                                            <td>{employee.email}</td>
                                            <td>
                                                <span className="hr-role-badge">
                                                    {employee.role}
                                                </span>
                                            </td>
                                            <td>{employee.department || 'Not assigned'}</td>
                                            <td>{employee.designation || 'Not assigned'}</td>
                                            <td>
                                                <button
                                                    type="button"
                                                    className="edit-employee-btn"
                                                    onClick={() => handleEditEmployee(employee)}
                                                >
                                                    Edit
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Leave Requests */}
                <section className="hr-section" id="leaves">

                    <div className="hr-section-heading">
                        <div>
                            <h2>Leave Requests</h2>
                            <p>Review and manage employee leave applications</p>
                        </div>
                        <span className="hr-section-count">
                            {leaves.length} Requests
                        </span>
                    </div>

                    {leaveMessage && (
                        <p className="leave-message">{leaveMessage}</p>
                    )}

                    <div className="employee-table-container">
                        <table className="employee-table">
                            <thead>
                                <tr>
                                    <th>Employee</th>
                                    <th>Email</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th>Reason</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {leaves.length === 0 ? (
                                    <tr>
                                        <td colSpan="7">No leave applications found.</td>
                                    </tr>
                                ) : (
                                    leaves.map(leave => (
                                        <tr key={leave._id}>
                                            <td>{leave.user?.name || 'Unknown'}</td>
                                            <td>{leave.user?.email || 'N/A'}</td>
                                            <td>{leave.startDate}</td>
                                            <td>{leave.endDate}</td>
                                            <td>{leave.reason}</td>
                                            <td>
                                                <span className={`hr-status-badge ${leave.status?.toLowerCase()}`}>
                                                    {leave.status}
                                                </span>
                                            </td>
                                            <td>
                                                {leave.status === 'Pending' ? (
                                                    <div className="leave-action-buttons">
                                                        <button
                                                            className="approve-btn"
                                                            onClick={() => updateLeaveStatus(leave._id, 'Approved')}
                                                        >
                                                            Approve
                                                        </button>
                                                        <button
                                                            className="reject-btn"
                                                            onClick={() => updateLeaveStatus(leave._id, 'Rejected')}
                                                        >
                                                            Reject
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <span className="hr-action-complete">Completed</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Attendance */}
                <section className="hr-section" id="attendance">

                    <div className="hr-section-heading">
                        <div>
                            <h2>Attendance Management</h2>
                            <p>Monitor employee attendance records</p>
                        </div>
                        <span className="hr-section-count">
                            {attendance.length} Records
                        </span>
                    </div>

                    <div className="employee-table-container">
                        <table className="employee-table">
                            <thead>
                                <tr>
                                    <th>Employee</th>
                                    <th>Email Address</th>
                                    <th>Date</th>
                                    <th>Check In</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {attendance.length === 0 ? (
                                    <tr>
                                        <td colSpan="5">No attendance records found.</td>
                                    </tr>
                                ) : (
                                    attendance.map(record => (
                                        <tr key={record._id}>
                                            <td>{record.user?.name || 'Unknown'}</td>
                                            <td>{record.user?.email || 'N/A'}</td>
                                            <td>{record.date}</td>
                                            <td>
                                                {record.checkIn
                                                    ? new Date(record.checkIn).toLocaleTimeString()
                                                    : 'N/A'}
                                            </td>
                                            <td>
                                                <span className="hr-status-badge approved">
                                                    {record.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Announcements */}
                <section className="hr-section" id="announcements">

                    <div className="hr-section-heading">
                        <div>
                            <h2>Company Announcements</h2>
                            <p>Share important updates with your organization</p>
                        </div>
                    </div>

                    <div className="hr-announcement-layout">

                        <div className="hr-announcement-editor">
                            <h3>
                                {editingAnnouncementId
                                    ? 'Edit Announcement'
                                    : 'Create Announcement'}
                            </h3>

                            <p className="hr-form-description">
                                Write an update to share with employees and managers.
                            </p>

                            <form
                                className="announcement-form"
                                onSubmit={createAnnouncement}
                            >
                                <label>Announcement Title</label>
                                <input
                                    type="text"
                                    placeholder="Enter announcement title"
                                    value={announcementTitle}
                                    onChange={e => setAnnouncementTitle(e.target.value)}
                                    required
                                />

                                <label>Announcement Details</label>
                                <textarea
                                    placeholder="Write announcement details..."
                                    value={announcementMessage}
                                    onChange={e => setAnnouncementMessage(e.target.value)}
                                    required
                                />

                                <button type="submit">
                                    {editingAnnouncementId
                                        ? 'Update Announcement'
                                        : 'Publish Announcement'}
                                </button>

                                {editingAnnouncementId && (
                                    <button
                                        type="button"
                                        onClick={cancelAnnouncementEdit}
                                    >
                                        Cancel Edit
                                    </button>
                                )}
                            </form>

                            {announcementStatus && (
                                <p className="announcement-status">
                                    {announcementStatus}
                                </p>
                            )}
                        </div>

                        <div className="hr-announcement-published">
                            <h3>Published Announcements</h3>
                            <p className="hr-form-description">
                                Recent updates shared with your organization.
                            </p>

                            {announcements.length === 0 ? (
                                <p>No announcements published yet.</p>
                            ) : (
                                <div className="announcement-list">
                                    {announcements.map(announcement => (
                                        <div
                                            className="announcement-card"
                                            key={announcement._id}
                                        >
                                            <h3>{announcement.title}</h3>
                                            <p>{announcement.message}</p>

                                            <small>
                                                Published by: {announcement.createdBy?.name || 'HR'}
                                            </small>

                                            <div className="announcement-actions">
                                                <button
                                                    type="button"
                                                    onClick={() => handleEditAnnouncement(announcement)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteAnnouncement(announcement._id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                    </div>
                </section>

                <footer className="hr-dashboard-footer">
                    <span>StaffSync HR Portal</span>
                    <span>Human Resource Management System</span>
                </footer>

            </main>
        </div>
    )
}

export default HRDashboard
