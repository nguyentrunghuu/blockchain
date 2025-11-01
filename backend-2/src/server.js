// src/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const { connectDB } = require('./config/database');
const db = require('./models'); // <-- import models/index.js (đúng thứ tự)
const authRoutes = require('./routes/authRoutes');
// const documentRoutes = require('./routes/documentRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));

app.get('/health', (req, res) => res.json({ status: 'OK', timestamp: new Date().toISOString() }));

app.use('/api/auth', authRoutes);
// app.use('/api/documents', require('./middleware/auth').requireAuth, documentRoutes);

app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

const startServer = async () => {
  try {
    await connectDB();

    // 🔧 Sync SAU KHI đã import models & associations
    await db.sequelize.sync({ alter: true }); // hoặc { force: false }
    console.log('✅ Database synced successfully');

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
