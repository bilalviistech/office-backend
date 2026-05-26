// backend/server.js
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const submissionRoutes = require('./routes/submissions');

dotenv.config();
connectDB();

const app = express();
app.use(cors({
    origin:"*"
}));
app.use(express.json());

app.use('/api/submissions', submissionRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));