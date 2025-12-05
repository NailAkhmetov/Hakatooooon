import mongoose from 'mongoose';

const universitySchema = new mongoose.Schema({
  name: String,
  city: String,
  country: String,
  popularityRank: Number,
  type: String,
  tuition: Number,
  language: [String],
  directions: [String],
  hasVirtualTour: { type: Boolean, default: false },
  admission: {
    requirements: String,
    documents: String,
    deadlines: String
  },
  reviews: [{
    author: String,
    text: String,
    rating: Number
  }],
  exchangePrograms: [{
    name: String,
    forWhom: String,
    description: String
  }]
}, { timestamps: true });

const University = mongoose.model('University', universitySchema);
export default University;