const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
  eventName: {
    type: String,
    required: true
  },
  photo: {
     data: Buffer,        
    contentType: String
    
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Gallery', gallerySchema);