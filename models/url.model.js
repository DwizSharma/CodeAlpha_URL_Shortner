const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
    urlCode: { type: String, required: true, unique: true, index: true },
    longUrl: { type: String, required: true },
    shortUrl: { type: String, required: true },
    clicks: { type: Number, required: true, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Url', urlSchema);