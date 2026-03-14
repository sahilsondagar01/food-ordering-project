const mongoose = require('mongoose');

const foodSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Food name is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Description is required']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: 0
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Pizza', 'Burger', 'Biryani', 'Chinese', 'South Indian', 'Desserts', 'Drinks', 'Other']
  },
  image: {
    type: String,
    default: 'https://via.placeholder.com/300x200?text=Food'
  },
  isAvailable: {
    type: Boolean,
    default: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Food', foodSchema);
