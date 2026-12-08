const express = require('express')
const router = express.Router()

const Leave = require('../models/Leave')
const authMiddleware = require('../middleware/authMiddleware')

// Apply for leave
router.post('/', authMiddleware, async (req, res) => {

    try {
        const { startDate, endDate, reason } = req.body

        if (!startDate || !endDate || !reason) {
            return res.status(400).json({
                message: 'Please fill all fields'
            })
        }

        if (endDate < startDate) {
            return res.status(400).json({
                message: 'End date cannot be before start date'
            })
        }

        const leave = new Leave({
            user: req.user.id,
            startDate,
            endDate,
            reason
        })

        await leave.save()

        res.status(201).json({
            message: 'Leave application submitted successfully!',
            leave
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }

})

// View my leave applications
router.get('/my', authMiddleware, async (req, res) => {

    try {
        const leaves = await Leave.find({
            user: req.user.id
        }).sort({ createdAt: -1 })

        res.status(200).json({
            leaves
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }

})

// Manager: View all employee leave applications
router.get('/manager/all', authMiddleware, async (req, res) => {

    try {
        if (req.user.role !== 'Manager') {
            return res.status(403).json({
                message: 'Access denied. Manager only.'
            })
        }

        const leaves = await Leave.find()
            .populate('user', 'name email')
            .sort({ createdAt: -1 })

        res.status(200).json({
            leaves
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }

})

module.exports = router