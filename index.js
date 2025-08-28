import 'dotenv/config';
import express from 'express';
import mysql from 'mysql2';

const app = express();
const port = 3000;

// Parse JSON request bodies
app.use(express.json());

//database configuration
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);
        return;
    }
    console.log('Connected to the database');
});

import apiRouter from './src/routes/api.js';
app.use('/api', apiRouter);

app.get('/', (req, res) => {
    res.send('Success');
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
