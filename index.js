const app = require('./app')           // This is the Express app from app.js
const config = require('./utils/config')

app.listen(config.PORT, () => {
  console.log(`Server running on port ${config.PORT}`)
})

