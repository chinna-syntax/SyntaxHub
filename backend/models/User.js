const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['STUDENT', 'TEACHER', 'ADMIN'], default: 'STUDENT' },
  studentId: { type: String }, // Roll number kosam
  batch: { type: String }, // Ex: CSE-A, ECE-B
  consistencyScore: { type: Number, default: 0 } // Daily labs chesthe peruguthundi
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);