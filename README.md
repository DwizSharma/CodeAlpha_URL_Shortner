# URL Shortener

![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=nodedotjs)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-brightgreen?logo=mongodb)
![License](https://img.shields.io/badge/license-MIT-green)

> A backend-first URL shortener API built with Express and MongoDB — clean route/controller separation, Helmet security headers, and rate limiting out of the box.

---

## ✨ Features

- Shorten long URLs to compact, shareable links
- MongoDB persistence via Mongoose
- Helmet security headers at the app boundary
- Express rate limiting (100 requests / 15 min per IP)
- Winston structured logging
- Clean route → controller architecture

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express 5 |
| Database | MongoDB (Mongoose) |
| Security | Helmet, CORS, express-rate-limit |
| Logging | Winston |
| Config | dotenv |

---

## 🚀 Quick Start

```bash
git clone https://github.com/DwizSharma/CodeAlpha_URL_Shortner.git
cd CodeAlpha_URL_Shortner
npm install
```

Create a `.env` file:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/url_shortener
NODE_ENV=development
```

Start the server:

```bash
npm start
```

---

## 📡 API

### Shorten a URL

```bash
POST /api/shorten
Content-Type: application/json

{ "originalUrl": "https://example.com/very/long/path" }
```

**Response:**
```json
{ "shortUrl": "http://localhost:3000/abc123" }
```

### Redirect

```bash
GET /:code
```

Redirects to the original URL.

---

## 📁 Project Layout

```
CodeAlpha_URL_Shortner/
├── app.js           Express app setup (middleware, routes)
├── server.js        Entry point — DB connect + listen
├── routes/          url.routes.js
├── controllers/     url.controller.js
├── models/          Url.js (Mongoose schema)
├── config/          db.js
└── utils/           logger.js (Winston)
```

---

## 📄 License

MIT © [DwizSharma](https://github.com/DwizSharma)
