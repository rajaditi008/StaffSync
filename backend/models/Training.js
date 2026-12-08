const mongoose = require('mongoose')
const trainingSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    trainer: {
        type: String,
        required: true
    },

    date: {
        type: String,
        required: true
    },

    duration: {
        type: String,
        required: true
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }

}, { timestamps: true })

module.exports = mongoose.model('Training', trainingSchema)