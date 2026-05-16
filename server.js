const dotenv = require('dotenv');
dotenv.config();

const express = require('express');
const connectDB = require('./src/config/db');

connectDB();

const app = express();
app.use(express.json());

app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/users', require('./src/routes/users'));

app.get('/', (req, res) => res.json({ message: 'Learning Platform API is running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
