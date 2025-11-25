import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true},
    role: {
        type: String,
        default: 'Empleado'},
    active: {
        type: Boolean,
        default: true},
    }, { timestamps: true});

    export default mongoose.model('User', userSchema);