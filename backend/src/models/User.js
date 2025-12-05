import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const surveySchema = new mongoose.Schema({
  isApplicant: { type: Boolean, default: false },
  age: Number,
  currentCity: String,
  targetCity: String,
  track: String
}, { _id: false });

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  username: { type: String, required: true },
  passwordHash: { type: String, required: true },
  survey: surveySchema
}, { timestamps: true });

userSchema.methods.comparePassword = async function(password) {
  return bcrypt.compare(password, this.passwordHash);
};

const User = mongoose.model('User', userSchema);
export default User;