import mongoose from 'mongoose';

const ReservationSchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String },
    email: { type: String, required: true },
    phone: { type: String },
    date: { type: String, required: true },
    time: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model('Reservation', ReservationSchema);
