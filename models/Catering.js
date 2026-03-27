import mongoose from 'mongoose';

const CateringSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    guests: { type: Number, required: true },
    date: { type: String, required: true },
    eventType: { type: String, required: true, enum: ['Wedding', 'Corporate', 'Party', 'Other'], default: 'Wedding' }
}, { timestamps: true });

export default mongoose.model('Catering', CateringSchema);
