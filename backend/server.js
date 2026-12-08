const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const authRoutes = require('./routes/authRoutes')
const attendanceRoutes = require('./routes/attendanceRoutes')
const leaveRoutes = require('./routes/leaveRoutes')
const hrRoutes = require('./routes/hrRoutes')
const trainingRoutes = require('./routes/trainingRoutes')
const announcementRoutes = require('./routes/announcementRoutes')
const profileRoutes = require('./routes/profileRoutes')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to StaffSync Backend!')
})

// Test route
app.get('/api/test', (req, res) => {
    res.json({
        message: 'StaffSync API is working successfully!'
    })
})

// Authentication routes
app.use('/api/auth', authRoutes)
app.use('/api/attendance', attendanceRoutes)
app.use('/api/leave', leaveRoutes)
app.use('/api/hr', hrRoutes)
app.use('/api/training', trainingRoutes)
app.use('/api/announcements', announcementRoutes)
app.use('/api/profile', profileRoutes)

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('MongoDB Connected Successfully!')

    const PORT = process.env.PORT || 5000

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
})
.catch((error) => {
    console.log('MongoDB Connection Error:', error.message)
})