
const express = require('express')
const router = express.Router()

const User = require('../models/user')
const authMiddleware = require('../middleware/authMiddleware')

// Get logged-in user's profile
router.get('/my', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id)
            .select('-password')

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        res.status(200).json({ user })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }
})

// Update logged-in user's profile
router.put('/my', authMiddleware, async (req, res) => {
    try {
        const { name, email, department, designation } = req.body

        if (!name || !email) {
            return res.status(400).json({
                message: 'Name and email are required'
            })
        }

        const existingUser = await User.findOne({
            email: email.toLowerCase().trim(),
            _id: { $ne: req.user.id }
        })

        if (existingUser) {
            return res.status(400).json({
                message: 'Email is already in use'
            })
        }

        const user = await User.findByIdAndUpdate(
            req.user.id,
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

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            })
        }

        res.status(200).json({
            message: 'Profile updated successfully',
            user
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }
})

module.exports = router