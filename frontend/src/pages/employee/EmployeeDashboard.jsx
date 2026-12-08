
import { useState, useEffect } from 'react'
import axios from 'axios'
import './EmployeeDashboard.css'

function EmployeeDashboard({ user, onLogout }) {
  const [attendance, setAttendance] = useState([])
  const [message, setMessage] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [reason, setReason] = useState('')
  const [leaves, setLeaves] = useState([])
  const [leaveMessage, setLeaveMessage] = useState('')
  const [trainings, setTrainings] = useState([])
  const [announcements, setAnnouncements] = useState([])

  const [profile, setProfile] = useState({
    name: user.name || '',
    email: user.email || '',
    department: user.department || '',
    designation: user.designation || '',
    role: user.role || ''
  })

  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [profileMessage, setProfileMessage] = useState('')

  const token = sessionStorage.getItem('token')

  const fetchProfile = async () => {
    try {
      const response = await axios.get(
        'http://https://staffsync-23t6.onrender.com/api/profile/my',
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )
      setProfile(response.data.user)
    } catch (error) {
      console.log('Profile Fetch Error:', error)
    }
  }

  const updateProfile = async (e) => {
    e.preventDefault()

    try {
      const response = await axios.put(
        'http://https://staffsync-23t6.onrender.com/api/profile/my',
        {
          name: profile.name,
          email: profile.email,
          department: profile.department,
          designation: profile.designation
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      setProfile(response.data.user)
      setProfileMessage('Profile updated successfully!')
      setIsEditingProfile(false)
    } catch (error) {
      setProfileMessage(
        error.response?.data?.message || 'Unable to update profile'
      )
    }
  }

  const fetchAttendance = async () => {
    try {
      const response = await axios.get(
        'http://https://staffsync-23t6.onrender.com/api/attendance/my',
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )
      setAttendance(response.data.attendance)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchLeaves = async () => {
    try {
      const response = await axios.get(
        'http://https://staffsync-23t6.onrender.com/api/leave/my',
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )
      setLeaves(response.data.leaves)
    } catch (error) {
      console.log(error)
    }
  }

  const fetchTrainings = async () => {
    try {
      const response = await axios.get(
        'http://https://staffsync-23t6.onrender.com/api/training',
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )
      setTrainings(response.data.trainings)
    } catch (error) {
      console.log('Training Fetch Error:', error)
    }
  }

  const fetchAnnouncements = async () => {
    try {
      const response = await axios.get(
        'http://https://staffsync-23t6.onrender.com/api/announcements',
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )
      setAnnouncements(response.data.announcements)
    } catch (error) {
      console.log('Announcement Fetch Error:', error)
    }
  }

  const applyLeave = async (e) => {
    e.preventDefault()

    if (startDate < new Date().toLocaleDateString('en-CA')) {
      setLeaveMessage('Start date cannot be in the past')
      return
    }

    try {
      const response = await axios.post(
        'http://https://staffsync-23t6.onrender.com/api/leave',
        { startDate, endDate, reason },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      setLeaveMessage(response.data.message)
      setStartDate('')
      setEndDate('')
      setReason('')
      fetchLeaves()
    } catch (error) {
      setLeaveMessage(
        error.response?.data?.message || 'Something went wrong'
      )
    }
  }

  useEffect(() => {
    fetchProfile()
    fetchAttendance()
    fetchLeaves()
    fetchTrainings()
    fetchAnnouncements()
  }, [])

  const markAttendance = async () => {
    try {
      const response = await axios.post(
        'http://https://staffsync-23t6.onrender.com/api/attendance/checkin',
        {},
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      setMessage(response.data.message)
      fetchAttendance()
    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Something went wrong'
      )
    }
  }

  const navigationItems = [
    { label: 'Dashboard', icon: '▦', link: '#overview' },
    { label: 'My Profile', icon: '◉', link: '#profile' },
    { label: 'Attendance', icon: '◷', link: '#attendance' },
    { label: 'Apply Leave', icon: '＋', link: '#leave' },
    { label: 'Training Programs', icon: '▤', link: '#training' },
    { label: 'Announcements', icon: '◈', link: '#announcements' }
  ]

  const pendingLeaves = leaves.filter(
    (leave) => leave.status?.toLowerCase() === 'pending'
  ).length

  return (
    <div className="employee-dashboard">

      <aside className="employee-sidebar">
        <div className="employee-sidebar-brand">
          <div className="employee-sidebar-logo">S</div>
          <div className="employee-sidebar-brand-text">
            <h2>StaffSync</h2>
            <p>Employee Portal</p>
          </div>
        </div>

        <div className="employee-sidebar-divider"></div>

        <nav className="employee-sidebar-nav">
          <p className="employee-sidebar-label">WORKSPACE</p>

          {navigationItems.map((item) => (
            <a
              href={item.link}
              className="employee-sidebar-link"
              key={item.label}
              title={item.label}
            >
              <span className="employee-sidebar-icon">{item.icon}</span>
              <span className="employee-sidebar-link-text">{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="employee-sidebar-bottom">
          <div className="employee-sidebar-user">
            <div className="employee-sidebar-user-info">
              <strong>{profile.name}</strong>
              <span>Employee</span>
            </div>
          </div>

          <button
            className="employee-sidebar-logout"
            onClick={onLogout}
            title="Logout"
          >
            <span className="employee-sidebar-icon">↪</span>
            <span className="employee-sidebar-link-text">Logout</span>
          </button>
        </div>
      </aside>

      <main className="employee-content">

        <header className="employee-topbar">
          <div>
            <span className="employee-page-label">WORKSPACE / OVERVIEW</span>
            <h1>Employee Dashboard</h1>
            <p>Welcome back, {profile.name}!</p>
          </div>

          <div className="employee-topbar-profile">
            <span>{profile.name}</span>
            <small>Employee</small>
          </div>
        </header>

        <section className="employee-summary-cards" id="overview">
          <div className="employee-summary-card">
            <div className="employee-card-top">
              <span className="employee-card-caption">ATTENDANCE</span>
              <span className="employee-card-icon">◷</span>
            </div>
            <h2>{attendance.length}</h2>
            <p>Days Present</p>
          </div>

          <div className="employee-summary-card">
            <div className="employee-card-top">
              <span className="employee-card-caption">LEAVE REQUESTS</span>
              <span className="employee-card-icon">▤</span>
            </div>
            <h2>{pendingLeaves}</h2>
            <p>Pending Applications</p>
          </div>

          <div className="employee-summary-card">
            <div className="employee-card-top">
              <span className="employee-card-caption">TRAINING PROGRAMS</span>
              <span className="employee-card-icon">▣</span>
            </div>
            <h2>{trainings.length}</h2>
            <p>Available Programs</p>
          </div>
        </section>

        <section className="employee-section" id="profile">
          <div className="employee-section-heading">
            <div>
              <h2>My Profile</h2>
              <p>View and manage your personal information</p>
            </div>
          </div>

          {isEditingProfile ? (
            <form className="employee-profile-form" onSubmit={updateProfile}>
              <div className="employee-form-grid">
                <div className="employee-form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) =>
                      setProfile({ ...profile, name: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="employee-form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="employee-form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    value={profile.department || ''}
                    onChange={(e) =>
                      setProfile({ ...profile, department: e.target.value })
                    }
                  />
                </div>

                <div className="employee-form-group">
                  <label>Designation</label>
                  <input
                    type="text"
                    value={profile.designation || ''}
                    onChange={(e) =>
                      setProfile({ ...profile, designation: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="employee-form-actions">
                <button type="submit">Save Changes</button>
                <button
                  type="button"
                  className="employee-secondary-button"
                  onClick={() => {
                    setIsEditingProfile(false)
                    fetchProfile()
                    setProfileMessage('')
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="employee-profile-details">
              <div><span>Full Name</span><strong>{profile.name}</strong></div>
              <div><span>Email Address</span><strong>{profile.email}</strong></div>
              <div><span>Role</span><strong>{profile.role}</strong></div>
              <div><span>Department</span><strong>{profile.department || 'Not assigned'}</strong></div>
              <div><span>Designation</span><strong>{profile.designation || 'Not assigned'}</strong></div>

              <button onClick={() => {
                setProfileMessage('')
                setIsEditingProfile(true)
              }}>
                Edit Profile
              </button>
            </div>
          )}

          {profileMessage && (
            <p className="employee-feedback-message">{profileMessage}</p>
          )}
        </section>

        <section className="employee-section" id="attendance">
          <div className="employee-section-heading">
            <div>
              <h2>Attendance</h2>
              <p>Mark your attendance and review your attendance history</p>
            </div>
            <button onClick={markAttendance}>Mark Attendance</button>
          </div>

          {message && (
            <p className="employee-feedback-message">{message}</p>
          )}

          <div className="employee-subsection">
            <h3>Attendance History</h3>

            {attendance.length === 0 ? (
              <p className="employee-empty-state">No attendance records found.</p>
            ) : (
              <div className="employee-record-list">
                {attendance.map((record) => (
                  <div className="employee-record-row" key={record._id}>
                    <span>{record.date}</span>
                    <span className={`employee-status ${record.status?.toLowerCase()}`}>
                      {record.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="employee-section" id="leave">
          <div className="employee-section-heading">
            <div>
              <h2>Apply for Leave</h2>
              <p>Submit a leave application and track its status</p>
            </div>
          </div>

          <form onSubmit={applyLeave} className="employee-leave-form">
            <div className="employee-form-grid">
              <div className="employee-form-group">
                <label>Start Date</label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </div>

              <div className="employee-form-group">
                <label>End Date</label>
                <input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  min={startDate}
                  required
                />
              </div>

              <div className="employee-form-group employee-full-width">
                <label>Reason for Leave</label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Enter your reason..."
                  required
                />
              </div>
            </div>

            <button type="submit">Submit Application</button>
          </form>

          {leaveMessage && (
            <p className="employee-feedback-message">{leaveMessage}</p>
          )}

          <div className="employee-subsection">
            <h3>My Leave Applications</h3>

            {leaves.length === 0 ? (
              <p className="employee-empty-state">No leave applications found.</p>
            ) : (
              <div className="employee-record-list">
                {leaves.map((leave) => (
                  <div className="employee-record-row employee-leave-row" key={leave._id}>
                    <div>
                      <strong>{leave.startDate} to {leave.endDate}</strong>
                      <p>{leave.reason}</p>
                    </div>

                    <span className={`employee-status ${leave.status?.toLowerCase()}`}>
                      {leave.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="employee-section" id="training">
          <div className="employee-section-heading">
            <div>
              <h2>Training & Development Programs</h2>
              <p>Explore available learning and development opportunities</p>
            </div>
            <span className="employee-section-count">{trainings.length} Programs</span>
          </div>

          {trainings.length === 0 ? (
            <p className="employee-empty-state">No training programs available right now.</p>
          ) : (
            <div className="employee-card-grid">
              {trainings.map((training) => (
                <div className="employee-info-card" key={training._id}>
                  <h3>{training.title}</h3>
                  <p>{training.description}</p>
                  <div className="employee-info-meta">
                    <span><strong>Trainer:</strong> {training.trainer}</span>
                    <span><strong>Date:</strong> {training.date}</span>
                    <span><strong>Duration:</strong> {training.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="employee-section" id="announcements">
          <div className="employee-section-heading">
            <div>
              <h2>Company Announcements</h2>
              <p>Stay updated with the latest company news</p>
            </div>
            <span className="employee-section-count">{announcements.length} Updates</span>
          </div>

          {announcements.length === 0 ? (
            <p className="employee-empty-state">No announcements available right now.</p>
          ) : (
            <div className="employee-card-grid">
              {announcements.map((announcement) => (
                <div className="employee-info-card" key={announcement._id}>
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

        <footer className="employee-dashboard-footer">
          StaffSync Employee Portal
        </footer>
      </main>
    </div>
  )
}

export default EmployeeDashboard