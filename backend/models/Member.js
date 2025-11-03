const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  post: {
    type: String,
    required: true
  },
  contact: {
    type: String,
    required: true
  },
  photo: {
    data: {
      type: Buffer
    },
    contentType: {
      type: String
    }
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Member', memberSchema);