
const express = require('express')
const router = express.Router()

const Training = require('../models/Training')
const authMiddleware = require('../middleware/authMiddleware')

// Check Manager access
const managerOnly = (req, res, next) => {

    if (req.user.role !== 'Manager') {
        return res.status(403).json({
            message: 'Access denied. Manager only.'
        })
    }

    next()
}

// Create a training program
router.post('/', authMiddleware, managerOnly, async (req, res) => {

    try {
        const { title, description, trainer, date, duration } = req.body

        if (!title || !description || !trainer || !date || !duration) {
            return res.status(400).json({
                message: 'Please fill all fields'
            })
        }

        const training = new Training({
            title,
            description,
            trainer,
            date,
            duration,
            createdBy: req.user.id
        })

        await training.save()

        res.status(201).json({
            message: 'Training program created successfully!',
            training
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }

})

// Get all training programs
router.get('/', authMiddleware, async (req, res) => {

    try {
        const trainings = await Training.find()
            .populate('createdBy', 'name email')
            .sort({ createdAt: -1 })

        res.status(200).json({
            trainings
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }

})

// Update a training program
router.put('/:id', authMiddleware, managerOnly, async (req, res) => {

    try {
        const { title, description, trainer, date, duration } = req.body

        if (!title || !description || !trainer || !date || !duration) {
            return res.status(400).json({
                message: 'Please fill all fields'
            })
        }

        const training = await Training.findByIdAndUpdate(
            req.params.id,
            {
                title,
                description,
                trainer,
                date,
                duration
            },
            {
                new: true,
                runValidators: true
            }
        )

        if (!training) {
            return res.status(404).json({
                message: 'Training program not found'
            })
        }

        res.status(200).json({
            message: 'Training program updated successfully!',
            training
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }

})

// Delete a training program
router.delete('/:id', authMiddleware, managerOnly, async (req, res) => {

    try {
        const training = await Training.findByIdAndDelete(req.params.id)

        if (!training) {
            return res.status(404).json({
                message: 'Training program not found'
            })
        }

        res.status(200).json({
            message: 'Training program deleted successfully!'
        })

    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        })
    }

})

module.exports = router