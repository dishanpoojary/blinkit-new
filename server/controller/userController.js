const Usermodel = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Login controller
const userLogin = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await Usermodel.findOne({ email });
    if (!user) return res.status(400).json({ status: "error", message: "User not found" });

    // Check if password is hashed or plain text
    let isMatch = false;
    if (user.password.startsWith('$2')) {
      // Password is bcrypt hashed
      isMatch = await bcrypt.compare(password, user.password);
    } else {
      // Password is plain text (backward compatibility for existing users)
      isMatch = password === user.password;
      // If login succeeds with plain text, hash and update the password
      if (isMatch) {
        const hashedPassword = await bcrypt.hash(password, 10);
        await Usermodel.findByIdAndUpdate(user._id, { password: hashedPassword });
      }
    }

    if (!isMatch) return res.status(400).json({ status: "error", message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, "secretKey", { expiresIn: "1h" });
    res.json({ status: "success", token, userId: user._id });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// Register controller
const userRegister = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const existing = await Usermodel.findOne({ email });
    if (existing) return res.status(400).json({ status: "error", message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new Usermodel({ name, email, password: hashedPassword });
    await user.save();

    res.json({ status: "success", message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ status: "error", message: err.message });
  }
};

// Get all users
const getUsers = async (req, res) => {
  try {
    const users = await Usermodel.find().sort({ createdAt: -1 });
    res.status(200).json({ users });
  } catch (err) {
    res.status(500).json({ error: "Error fetching users: " + err });
  }
};

module.exports = { userLogin, userRegister, getUsers };