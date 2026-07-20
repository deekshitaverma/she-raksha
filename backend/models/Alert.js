import mongoose from 'mongoose';

const alertSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true },
    address: String
  },
  status: { type: String, enum: ['active', 'in-progress', 'resolved'], default: 'active' },
  message: { type: String, default: 'SOS Alert! I need immediate help!' },
  trustedContactsNotified: [{
    contact: { name: String, phone: String, email: String },
    notifiedAt: Date,
    method: String
  }]
}, { timestamps: true });

alertSchema.index({ location: '2dsphere' });

export default mongoose.model('Alert', alertSchema);
