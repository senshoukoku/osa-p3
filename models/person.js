const mongoose = require('mongoose')

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minlength: 3,
    required: true
  },
  number: {
    type: String,
    minlength: 6,
    validate: {
    validator: function(v) {
      // Accepts formats: XX-XXXX-XXXX, XXX-XXX-XXXX, XX-XXXXXXXX, etc.
      return /^\d{2,3}-\d{3,4}-\d{4}$/.test(v) || /^\d{2,3}-\d{6,}$/.test(v)
    },
    message: props => `${props.value} is not a valid phone number!`
  },
    required: [true, 'User phone number required']
  }
})

// Transform _id -> id and delete __v
personSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

module.exports = mongoose.model('Person', personSchema)