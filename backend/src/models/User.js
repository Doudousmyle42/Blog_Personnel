import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Nom requis'],
    minlength: 3
  },
  username: {
    type: String,
    required: [true, 'Username requis'],
    unique: true,
    lowercase: true,
    minlength: 3
  },
  email: {
    type: String,
    required: [true, 'Email requis'],
    unique: true,
    match: [/^\S+@\S+\.\S+$/, 'Email invalide']
  },
  password: {
    type: String,
    required: [true, 'Password requis'],
    minlength: 6,
    select: false
  },
  profileImage: String,
  bio: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

// Hash password avant save
userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  this.password = await bcrypt.hash(this.password, 10);
});

// Comparer passwords
userSchema.methods.matchPassword = async function (pwd) {
  return await bcrypt.compare(pwd, this.password);
};

export default mongoose.model('User', userSchema);
