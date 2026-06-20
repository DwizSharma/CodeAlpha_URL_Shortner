const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const urlRoutes = require('./routes/url.routes');

const app = express();

app.use(helmet());
app.use(express.json());
app.use(cors());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100, 
    message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

app.use('/', urlRoutes);

module.exports = app;