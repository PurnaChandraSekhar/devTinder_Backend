import mongoose from "mongoose";

const { Schema, model } = mongoose;

const userSchema = Schema({
    firstName: { type: String, required: true },
    lastName: String,
    age: Number,
    email: { type: String, required: true },
    password: { type: String, required: true },
    gender: { type: String, required: true }
});

export const UserModel = model('User', userSchema);