const Url = require('../models/url.model');
const crypto = require('crypto');
const logger = require('../utils/logger');

const isValidUrl = (urlString) => {
    try {
        new URL(urlString);
        return true;
    } catch (err) {
        return false;
    }
};

exports.shortenUrl = async (req, res) => {
    const { longUrl } = req.body;
    const baseUrl = process.env.BASE_URL;

    if (!longUrl || !isValidUrl(longUrl)) {
        return res.status(400).json({ success: false, message: 'Invalid URL provided' });
    }

    try {
        let url = await Url.findOne({ longUrl });
        if (url) return res.status(200).json({ success: true, data: url });

        const urlCode = crypto.randomBytes(4).toString('base64url');
        const shortUrl = `${baseUrl}/${urlCode}`;

        url = new Url({ urlCode, longUrl, shortUrl });
        await url.save();
        
        return res.status(201).json({ success: true, data: url });
    } catch (error) {
        logger.error(error.message);
        return res.status(500).json({ success: false, message: 'Server error' });
    }
};

exports.redirectUrl = async (req, res) => {
    try {
        const url = await Url.findOne({ urlCode: req.params.code });
        if (url) {
            url.clicks++;
            await url.save();
            return res.redirect(url.longUrl);
        } else {
            return res.status(404).json({ success: false, message: 'No URL found' });
        }
    } catch (error) {
        logger.error(error.message);
        return res.status(500).json({ success: false, message: 'Server error' });
    }
};