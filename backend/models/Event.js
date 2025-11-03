const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  venue: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    enum: ['Cultural', 'Music', 'Dance', 'Drama', 'Coding', 'Art', 'Sport', 'Special', 'Others'],
    default: 'Others'
  },
  photo: {
    data: Buffer,
    contentType: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);