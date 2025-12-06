import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  cart: { 
    type: [{
      id: Number,
      name: String,
      fullName: String,
      price: Number,
      image: String,
      quantity: Number,
      productCode: String
    }], 
    default: [] 
  },
  orders: { 
    type: [{
      id: String,
      items: Array,
      total: Number,
      date: String,
      status: String,
      estimatedDelivery: String,
      trackingUpdates: Array
    }], 
    default: [] 
  }
}, { timestamps: true });

// Hash password before saving
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Compare entered password with stored hash
userSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

export default mongoose.model("User", userSchema);
