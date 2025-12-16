const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

// Middleware'ler
app.use(helmet());
app.use(cors());
app.use(express.json());

// Sağlık Kontrolü (Health Check) - Seniorlar bunu hep koyar!
// Load Balancer veya Kubernetes sunucunun yaşayıp yaşamadığını buradan anlar.
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'success', message: 'Sistem çalışıyor 🚀' });
});

module.exports = app;