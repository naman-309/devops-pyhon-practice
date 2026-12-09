const express = require('express');
const app = express();

// Trust Nginx reverse proxy headers so req.ip gives the real client IP
app.set('trust proxy', 1);

const LIMIT = 5;
const WINDOW_MS = 60 * 1000; // 1 minute
const ipTracker = new Map();

app.get('/api/ping', (req, res) => {
    const clientIp = req.ip;
    const now = Date.now();

    let record = ipTracker.get(clientIp);

    // Reset if first request or 1-minute window expired
    if (!record || now > record.resetTime) {
        record = { count: 0, resetTime: now + WINDOW_MS };
    }

    const secondsLeft = Math.ceil((record.resetTime - now) / 1000);

    if (record.count >= LIMIT) {
        return res.status(429).json({
            allowed: false,
            ip: clientIp,
            message: `Rate limit exceeded! Blocked for ${secondsLeft}s`,
            remaining: 0,
            resetInSeconds: secondsLeft,
        });
    }

    record.count += 1;
    ipTracker.set(clientIp, record);

    res.status(200).json({
        allowed: true,
        ip: clientIp,
        message: 'Request successful!',
        remaining: LIMIT - record.count,
        resetInSeconds: secondsLeft,
    });
});

app.listen(5000, () => {
    console.log('Gateway API running on port 5000');
});