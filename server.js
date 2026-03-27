const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
const port = 3000;

// ✅ แก้ตรงนี้ (สำคัญ)
const db = mysql.createConnection({
    host: '127.0.0.1',   // ❗ เปลี่ยนจาก localhost
    user: 'root',
    password: '123456',
    database: 'iot_dashboard'
});

// Connect to MySQL
db.connect((err) => {
    if (err) {
        console.error('❌ MySQL Error:', err);
        return;
    }
    console.log('✅ Connected to MySQL');
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// =========================
// ✅ TEST ROUTE (สำคัญมาก)
// =========================
app.post('/api/sensor', (req, res) => {
    console.log('📥 Data from ESP:', req.body);

    const { temperature, humidity } = req.body;

    if (temperature === undefined || humidity === undefined) {
        return res.status(400).json({ error: 'Missing data' });
    }

    const query = 'INSERT INTO sensor_data (temperature, humidity) VALUES (?, ?)';

    db.execute(query, [temperature, humidity], (err, result) => {
        if (err) {
            console.error('❌ Insert Error:', err);

            // ❗ ยังตอบกลับ แม้ error (กัน timeout)
            return res.status(500).json({ error: 'DB error' });
        }

        console.log('✅ Insert OK');
        res.status(201).json({ message: 'OK' });
    });
});

// =========================
// GET
// =========================
app.get('/api/sensor', (req, res) => {
    const query = 'SELECT * FROM sensor_data ORDER BY id DESC LIMIT 50';

    db.execute(query, (err, results) => {
        if (err) {
            console.error('❌ Fetch Error:', err);
            return res.status(500).json({ error: 'Fetch error' });
        }

        res.json(results);
    });
});

// =========================
// ✅ แก้ตรงนี้ (สำคัญมาก)
// =========================
app.listen(port, '0.0.0.0', () => {
    console.log(`🚀 Server running on port ${port}`);
});