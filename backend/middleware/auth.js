const jwt = require('jsonwebtoken');
const User = require('../models/user');

function parseCookies(header) {
    const cookies = {};
    if (!header) return cookies;
    for (const pair of header.split(';')) {
        const index = pair.indexOf('=');
        if (index === -1) continue;
        const name = pair.slice(0, index).trim();
        cookies[name] = decodeURIComponent(pair.slice(index + 1).trim());
    }
    return cookies;
}

async function auth(req, res, next) {
    try {
        const token = parseCookies(req.headers.cookie).token;
        if (!token) return next();

        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(payload.userId);
        next();
    } catch {
        next();
    }
}

module.exports = auth;
