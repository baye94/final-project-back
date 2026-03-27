import mongoose from 'mongoose';

const MenuSchema = new mongoose.Schema({
    title: { type: String, required: true },
    image: { type: String, required: true },
    category: { type: String },
    price: { type: Number, required: true, default: 0 },
    description: { type: String }
}, { timestamps: true });

export default mongoose.model('Menu', MenuSchema);
