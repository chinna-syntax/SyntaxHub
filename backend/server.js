const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Super ga Connect Ayindi!'))
  .catch((err) => console.log('❌ DB Error:', err));

// Basic Route
app.get('/', (req, res) => {
  res.send('SyntaxHub API is running!');
});

// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server Port ${PORT} lo Run Avuthundi...`);
});