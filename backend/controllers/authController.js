import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

function issueCookie(res, userId) {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1d" });
  res.cookie("token", token, {
    httpOnly: true, secure: process.env.NODE_ENV === "production",
    sameSite: "lax", maxAge: 86400000, path: "/"
  });
}

const publicUser = user => ({ id: user._id, name: user.name, email: user.email, role: user.role });

export async function register(req, res) {
  try {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 8)
      return res.status(400).json({ message: "Enter a valid name, email and password (8+ characters)." });
    if (await User.findOne({ email })) return res.status(409).json({ message: "Email is already registered." });
    const user = await User.create({ name, email, password: await bcrypt.hash(password, 12) });
    issueCookie(res, user._id);
    res.status(201).json({ user: publicUser(user) });
  } catch (error) {
    res.status(500).json({ message: "Registration failed." });
  }
}

export async function login(req, res) {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(401).json({ message: "Email or password is incorrect." });
    issueCookie(res, user._id);
    res.json({ user: publicUser(user) });
  } catch {
    res.status(500).json({ message: "Login failed." });
  }
}

export function logout(req, res) {
  res.clearCookie("token", { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/" });
  res.json({ message: "Signed out." });
}

export function profile(req, res) {
  res.json({ user: publicUser(req.user) });
}
