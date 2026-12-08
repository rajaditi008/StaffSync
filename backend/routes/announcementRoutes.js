const express = require('express')
const router = express.Router()
const Announcement = require('../models/Announcement')
const authMiddleware = require('../middleware/authMiddleware')

// HR-only middleware
const hrOnly = (req, res, next) => {

    if (req.user.role !== 'HR') {
        return res.status(403).json({
            message: 'Access denied. HR only.'
        })
    }

    next()
}

// HR: Create announcement
router.post('/', authMiddleware, hrOnly, async (req, res) => {

    try {
        const { title, message } = req.body

        if (!title || !message) {
            return res.status(400).json({
                message: 'Title and message are required'
            })
        }

        const announcement = new Announcement({
            title,
            message,
            createdBy: req.user.id
        })

        await announcement.save()

        res.status(201).json({
            message: 'Announcement published successfully!',
            announcement
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }
})

// All logged-in users: View announcements
router.get('/', authMiddleware, async (req, res) => {

    try {
        const announcements = await Announcement.find()
            .populate('createdBy', 'name')
            .sort({ createdAt: -1 })

        res.status(200).json({ announcements })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }
})

// HR: Update announcement
router.put('/:id', authMiddleware, hrOnly, async (req, res) => {

    try {
        const { title, message } = req.body

        if (!title || !message) {
            return res.status(400).json({
                message: 'Title and message are required'
            })
        }

        const announcement = await Announcement.findByIdAndUpdate(
            req.params.id,
            {
                title,
                message
            },
            {
                new: true,
                runValidators: true
            }
        )

        if (!announcement) {
            return res.status(404).json({
                message: 'Announcement not found'
            })
        }

        res.status(200).json({
            message: 'Announcement updated successfully!',
            announcement
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }
})

// HR: Delete announcement
router.delete('/:id', authMiddleware, hrOnly, async (req, res) => {

    try {
        const announcement = await Announcement.findByIdAndDelete(
            req.params.id
        )

        if (!announcement) {
            return res.status(404).json({
                message: 'Announcement not found'
            })
        }

        res.status(200).json({
            message: 'Announcement deleted successfully!'
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }
})

module.exports = router