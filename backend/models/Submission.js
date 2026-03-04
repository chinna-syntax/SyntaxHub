const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, // Ye student rasadu
  lab: { type: mongoose.Schema.Types.ObjectId, ref: 'Lab', required: true }, // Ye question ki rasadu
  code: { type: String, required: true }, // Student rasina C code
  language: { type: String, default: 'C' },
  status: { type: String, enum: ['PASSED', 'FAILED', 'PENDING'], default: 'PENDING' },
  score: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Submission', submissionSchema);