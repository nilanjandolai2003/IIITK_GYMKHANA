const mongoose = require('mongoose');

const awardSchema = new mongoose.Schema({
  eventName: {
    type: String,
    required: true
  },
  winnerName: {
    type: String,
    required: true
  },
  firstRunnerUp:{
    type:String
  },
  secondRunnerUp:{
    type:String
  },
  photo:{
    data: Buffer,        
    contentType: String 
  },
  date: {
    type: Date,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Award', awardSchema);