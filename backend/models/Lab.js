const mongoose = require('mongoose');

const labSchema = new mongoose.Schema({
  title: { type: String, required: true }, // Ex: "Print Hello World in C"
  description: { type: String, required: true }, // Question details
  allowedLanguages: { type: [String], default: ['C'] }, // Only C language support present ki
  testCases: [
    {
      input: { type: String }, // Ex: "5"
      expectedOutput: { type: String } // Ex: "120" (Factorial of 5)
    }
  ],
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Ye teacher create chesaro valla ID
  deadline: { type: Date } // Lab submission last date
}, { timestamps: true });

module.exports = mongoose.model('Lab', labSchema);