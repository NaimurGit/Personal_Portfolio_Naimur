const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true },
  icon: { type: String },
  category: { type: String }
});

module.exports = mongoose.model('Skill', skillSchema);