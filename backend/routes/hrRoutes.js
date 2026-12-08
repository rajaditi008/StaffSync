const express = require('express')
const router = express.Router()

const User = require('../models/user')
const Leave = require('../models/Leave')
const authMiddleware = require('../middleware/authMiddleware')

// Check HR access
const hrOnly = (req, res, next) => {
    if (req.user.role !== 'HR') {
        return res.status(403).json({
            message: 'Access denied. HR only.'
        })
    }

    next()
}

// Get all employees
router.get('/employees', authMiddleware, hrOnly, async (req, res) => {
    try {
        const employees = await User.find()
            .select('-password')
            .sort({ createdAt: -1 })

        res.status(200).json({ employees })

    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
})

// Update employee details
router.put('/employees/:id', authMiddleware, hrOnly, async (req, res) => {
    try {
        const { name, email, department, designation } = req.body

        if (!name || !email) {
            return res.status(400).json({
                message: 'Name and email are required'
            })
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase().trim(),
            _id: { $ne: req.params.id }
        })

        if (existingUser) {
            return res.status(400).json({
                message: 'Email is already in use'
            })
        }

        const employee = await User.findByIdAndUpdate(
            req.params.id,
            {
                name,
                email,
                department,
                designation
            },
            {
                new: true,
                runValidators: true
            }
        ).select('-password')

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            })
        }

        res.status(200).json({
            message: 'Employee updated successfully!',
            employee
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }
})

// Get all leave applications
router.get('/leaves', authMiddleware, hrOnly, async (req, res) => {
    try {
        const leaves = await Leave.find()
            .populate('user', 'name email')
            .sort({ createdAt: -1 })

        res.status(200).json({ leaves })

    } catch (error) {
        res.status(500).json({ message: 'Server error' })
    }
})

// Approve or reject a leave application
router.patch('/leaves/:id', authMiddleware, hrOnly, async (req, res) => {
    try {
        const { status } = req.body

        if (!['Approved', 'Rejected'].includes(status)) {
            return res.status(400).json({
                message: 'Invalid leave status'
            })
        }

        const leave = await Leave.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        )

        if (!leave) {
            return res.status(404).json({
                message: 'Leave application not found'
            })
        }

        res.status(200).json({
            message: `Leave application ${status.toLowerCase()} successfully!`,
            leave
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error'
        })
    }
})

module.exports = router