import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, "Email is required"],
        unique: [true,'Email already exists'],
        lowercase: true,
        trim: true,
        match: [
            /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
            "Please enter a valid email"
        ]
    },
    name: {
        type: String,
        required: [true, "Name is required is created an account"],
        trim: true,
        minlength: 3,
        maxlength: 50,
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: 6,
        select: false
    }
}, {
    timestamps: true
});