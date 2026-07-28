const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    title: {
        type: String,
        trim: true,
        default: ''
    },
    bio: {
        type: String,
        trim: true,
        default: ''
    },
    currentRole: {
        type: String,
        trim: true,
        default: ''
    },
    targetRole: {
        type: String,
        trim: true,
        default: ''
    },
    avatar: {
        type: String,
        trim: true,
        default: ''
    }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);
module.exports = User;
