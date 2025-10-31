import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  provider: { type: String, required: true },
  providerId: { type: String, required: true, unique: true },
  displayName: { type: String },
  email: { type: String }
}, { timestamps: true });

const User = mongoose.model('User', userSchema);
export default User;


