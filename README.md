# Wren byTech Laptop Store

Wren byTech is a laptop store web app built with React 19, Express 5 and MongoDB. Visitors can add laptops to a cart, place an order, send a message through a contact form and ask a small help chatbot.

## Features

- Product page with add to cart and item quantities
- Checkout with cash on delivery or online payment (demo only, no real payment is taken)
- Orders saved to MongoDB, with a local copy if the server is down
- Contact form that sends email through EmailJS
- Draggable chatbot that answers common questions with keyword rules
- Animated intro, plus About, Services and FAQ pages

## Tech stack

- Frontend: React 19, Vite, React Router, CSS, EmailJS
- Backend: Node.js, Express 5, Mongoose, MongoDB

## Run locally

You need Node.js and a running MongoDB.

```bash
git clone https://github.com/massna-ijaz/wren-bytech-laptop-store.git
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

## FAQ

### Which laptops are in the store?

Four sample products: MacBook Pro 16 ($2,499), HP Spectre x360 ($1,299), Samsung Galaxy Book3 ($1,199) and Dell XPS 13 ($999). They are listed in `src/data.js`.

### How do I add a laptop?

Put its picture in `src/images`, then add an entry with the brand, model, price, image and description to `src/data.js`.

### Does the checkout take real payments?

No. There is no payment gateway, so the card form is only a demo. MongoDB stores the masked card number and the expiry date.

### What happens to an order when the server is down?

The page saves it in the browser's `localStorage` under `pending-order` and tells the shopper. It is not sent again automatically.

### Is the chatbot an AI model?

No. It runs in the browser and matches keywords such as price, order, delivery and refund, so it needs no API key.

## About the commit history

I built this project locally in December 2025 and uploaded it to GitHub in December 2026. The older commits were created at upload time and dated from each file's last saved date.

## Author

[Massna Ijaz](https://github.com/massna-ijaz), Machine Learning Engineer and Computer Vision Researcher. Portfolio: [massna-ijaz-portfolio.vercel.app](https://massna-ijaz-portfolio.vercel.app)
