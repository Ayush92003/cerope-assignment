import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  avatar: { type: String, default: "" },
  password: { type: String },
  gender: { type: String, enum: ["male", "female", "other"] },
  country: { type: String },
  city: { type: String },
  phoneNumber: { type: String },
  dateOfBirth: { type: Date },
});

const User = mongoose.model("User", userSchema);
export default User;
