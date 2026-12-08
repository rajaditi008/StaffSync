const express = require('express')
const router = express.Router()
const Attendance = require('../models/Attendance')
const authMiddleware = require('../middleware/authMiddleware')

// MARK ATTENDANCE
router.post('/checkin', authMiddleware, async (req, res) => {

    try {

        // Only employees can mark attendance
        if (req.user.role !== 'Employee') {
            return res.status(403).json({
                message: 'Only employees can mark attendance'
            })
        }

        // Get today's date in Indian Standard Time
        const today = new Intl.DateTimeFormat('en-CA', {
            timeZone: 'Asia/Kolkata',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        }).format(new Date())

        // Check existing attendance
        const existingRecord = await Attendance.findOne({
            user: req.user.id,
            date: today
        })

        if (existingRecord) {
            return res.status(400).json({
                message: 'Attendance already marked today'
            })
        }

        // Create attendance record
        const attendance = new Attendance({
            user: req.user.id,
            date: today,
            checkIn: new Date()
        })

        await attendance.save()

        res.status(201).json({
            message: 'Attendance marked successfully!',
            attendance
        })

    } catch (error) {

        if (error.code === 11000) {
            return res.status(400).json({
                message: 'Attendance already marked today'
            })
        }

        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }
})


// HR: VIEW ALL EMPLOYEE ATTENDANCE
router.get('/all', authMiddleware, async (req, res) => {

    try {

        // Only HR can view all attendance records
        if (req.user.role !== 'HR') {
            return res.status(403).json({
                message: 'Access denied. HR only.'
            })
        }

        const records = await Attendance.find()
            .populate('user', 'name email')
            .sort({ date: -1 })

        res.status(200).json({
            attendance: records
        })

    } catch (error) {

        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }
})


// GET EMPLOYEE ATTENDANCE HISTORY
router.get('/my', authMiddleware, async (req, res) => {

    try {

        const records = await Attendance.find({
            user: req.user.id
        }).sort({ date: -1 })

        res.json({
            attendance: records
        })

    } catch (error) {

        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }
})

module.exports = router