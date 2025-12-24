// Simple Node.js server for syncing data between devices
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Enable CORS for all origins
app.use(cors());

// Increase payload size limit to 50MB for base64 images
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Data file paths
const BIKES_FILE = path.join(__dirname, 'data', 'bikes.json');
const ORDERS_FILE = path.join(__dirname, 'data', 'orders.json');

// Ensure data directory exists
if (!fs.existsSync(path.join(__dirname, 'data'))) {
    fs.mkdirSync(path.join(__dirname, 'data'));
}

// Initialize files if they don't exist
if (!fs.existsSync(BIKES_FILE)) {
    fs.writeFileSync(BIKES_FILE, JSON.stringify([]));
}
if (!fs.existsSync(ORDERS_FILE)) {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify([]));
}

// Get bikes
app.get('/api/bikes', (req, res) => {
    const bikes = JSON.parse(fs.readFileSync(BIKES_FILE, 'utf8'));
    res.json(bikes);
});

// Save bikes
app.post('/api/bikes', (req, res) => {
    fs.writeFileSync(BIKES_FILE, JSON.stringify(req.body, null, 2));
    res.json({ success: true });
});

// Get orders
app.get('/api/orders', (req, res) => {
    const orders = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8'));
    res.json(orders);
});

// Save orders
app.post('/api/orders', (req, res) => {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(req.body, null, 2));
    res.json({ success: true });
});

// Add single order
app.post('/api/orders/add', (req, res) => {
    const orders = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf8'));
    orders.push(req.body);
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));
    res.json({ success: true, order: req.body });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`\n🚀 Server running at:\n`);
    console.log(`   Local:   http://localhost:${PORT}`);
    console.log(`   Network: http://192.168.100.35:${PORT}\n`);
    console.log(`✅ Phone and PC will now sync data!\n`);
});
