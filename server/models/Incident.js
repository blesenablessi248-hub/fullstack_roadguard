const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Pothole', 'Accident', 'Waterlogging', 'Roadblock'], 
    default: 'Pothole' 
  },
  description: { type: String },
  lat: { type: Number, required: true },
  lng: { type: Number, required: true },
  status: { 
    type: String, 
    enum: ['Pending', 'Resolved'], 
    default: 'Pending' 
  }
}, { timestamps: true });

module.exports = mongoose.model('Incident', incidentSchema);