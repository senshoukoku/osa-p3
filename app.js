const express = require('express')
const path = require('path')
const cors = require('cors')
require('dotenv').config()            // load .env if you have one

const mongoose = require('mongoose')
const MONGODB_URI = process.env.MONGODB_URI

if (MONGODB_URI) {
  mongoose.set('strictQuery', false)
  mongoose.connect(MONGODB_URI)
    .then(() => console.log('connected to MongoDB'))
    .catch(err => console.error('MongoDB connection error:', err.message))
} else {
  console.log('No MONGODB_URI – using in‑memory data (if any)')
}

const personsRouter = require('./controllers/persons')
const middleware = require('./utils/middleware')

const app = express()

// ======================================================
// 1. STATIC FILES – serve React build (dist/)
// ======================================================
const staticPath = path.join(__dirname, 'dist')
console.log('Serving static files from:', staticPath)
app.use(express.static(staticPath))

// ======================================================
// 2. CORE MIDDLEWARE
// ======================================================
app.use(cors())
app.use(express.json())

const morgan = require('morgan')
app.use(morgan('tiny'))

// ======================================================
// 3. API ROUTES
// ======================================================
app.use('/api/persons', personsRouter)

// ======================================================
// 4. CATCH-ALL for React Router (optional but safe)
//    If the static middleware doesn't automatically serve
//    index.html for the root "/", this forces it.
// ======================================================
app.get('/', (req, res) => {
  res.sendFile(path.join(staticPath, 'index.html'))
})

// If you use client-side routing (like /persons/123),
// uncomment the next catch-all to always send index.html
// app.get('*', (req, res) => {
//   res.sendFile(path.join(staticPath, 'index.html'))
// })

// ======================================================
// 5. UNKNOWN ENDPOINT & ERROR HANDLER
// ======================================================
app.use(middleware.unknownEndpoint)
app.use(middleware.errorHandler)

module.exports = app