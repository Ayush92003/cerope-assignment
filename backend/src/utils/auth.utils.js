import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import envVars from "../config/env.config.js";
export const generateToken = (user) => {
  const payload = {
    id: user._id,
    email: user.email,
  };
  return jwt.sign(payload, envVars.JWT_SECRET, { expiresIn: "1d" });
};

export const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};

export const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};
