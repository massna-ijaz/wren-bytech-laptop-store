const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const dotenv = require('dotenv')
dotenv.config()

const app = express()
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/laptop_store'
let mongoReady = false
mongoose
  .connect(uri, { dbName: 'laptop_store' })
  .then(() => {
    mongoReady = true
    console.log('MongoDB connected')
  })
  .catch((err) => {
    mongoReady = false
    console.error('MongoDB connection error', err.message)
  })

const orderSchema = new mongoose.Schema({
  items: [
    {
      id: Number,
      brand: String,
      model: String,
      price: String,
      image: String,
      quantity: Number,
    },
  ],
  total: Number,
  paymentType: { type: String, enum: ['cod', 'card'] },
  user: {
    name: String,
    email: String,
    address: String,
  },
  card: {
    numberMasked: String,
    expiry: String,
  },
  createdAt: { type: Date, default: Date.now },
})

const Order = mongoose.model('Order', orderSchema)
app.post('/api/orders', async (req, res) => {
  try {
    if (!mongoReady) return res.status(503).json({ error: 'Database not connected' })
    const order = await Order.create(req.body)
    return res.status(201).json({ id: order._id })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Failed to create order' })
  }
})

app.get('/api/orders', async (_req, res) => {
  try {
    if (!mongoReady) return res.status(503).json({ error: 'Database not connected' })
    const orders = await Order.find({}).sort({ createdAt: -1 }).limit(100)
    res.json(orders)
  } catch {
    res.status(500).json({ error: 'Failed to fetch orders' })
  }
})

app.get('/api/health', (_req, res) => {
  res.json({ mongoReady })
})

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`))
