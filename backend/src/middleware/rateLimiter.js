const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 2000,                 // raised from 200 — cards + favorites checks add up
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => req.ip === '::1' || req.ip === '127.0.0.1', // skip localhost entirely
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes.',
  },
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again after 15 minutes.',
  },
  skipSuccessfulRequests: true,
});

const recommendationLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60,
  skip: (req) => req.ip === '::1' || req.ip === '127.0.0.1', // skip localhost
  message: {
    success: false,
    message: 'Too many recommendation requests, please slow down.',
  },
});

module.exports = { apiLimiter, authLimiter, recommendationLimiter };
