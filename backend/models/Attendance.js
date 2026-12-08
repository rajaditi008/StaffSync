const mongoose = require('mongoose')
const attendanceSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },

    date: {
        type: String,
        required: true
    },

    checkIn: {
        type: Date,
        default: Date.now
    },

    status: {
        type: String,
        enum: ['Present'],
        default: 'Present'
    }

}, { timestamps: true })

// Prevent multiple attendance records for one user per day
attendanceSchema.index(
    { user: 1, date: 1 },
    { unique: true }
)

module.exports = mongoose.model(
    'Attendance',
    attendanceSchema
)