# Wren byTech Laptop Store

A laptop store web app with a cart, checkout, contact form and a small help chatbot.

## Features

- Product page with add to cart and item quantities
- Checkout with cash on delivery or online payment (demo only, no real payment is taken)
- Orders saved to MongoDB, with a local copy if the server is down
- Contact form that sends email through EmailJS
- Draggable chatbot that answers common questions with keyword rules
- Animated intro, plus About, Services and FAQ pages

## Tech stack

- **Frontend:** React 19, Vite, React Router, CSS, EmailJS
- **Backend:** Node.js, Express 5, Mongoose, MongoDB

## Run locally

You need Node.js and a running MongoDB.

```bash
git clone https://github.com/massssssssssna/wren-bytech-laptop-store.git
cd wren-bytech-laptop-store
npm install
npm run dev
```

In a second terminal:

```bash
cd server
npm install
npm start
```

The site runs on http://localhost:5173 and the server on http://localhost:5000.

To send contact emails, create `.env` in the project root:

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

To use another database, set `MONGODB_URI` in `server/.env`.

## API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/orders` | Create an order |
| GET | `/api/orders` | List the latest 100 orders |
| GET | `/api/health` | Check the database connection |

This is a learning project. Do not enter real card details, and add authentication before putting it online.

## About the commit history

I built this project locally in December 2025 and uploaded it to GitHub in December 2026. The older commits were created at upload time and dated from each file's last saved date.

## Author

[Massna Ijaz](https://github.com/massssssssssna)
