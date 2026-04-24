const mongoose = require("mongoose");
const Usermodel = require("../models/User");

//login controller
const userLogin = async (req, res) => {
  const { email, password } = req.body;

  Usermodel.findOne({ email }).then((user) => {
    if (user) {
      if (user.password === password) {
        res.json("success");
      } else {
        res.json("password is incorrect");
      }
    } else {
      res.json("no record exists");
    }
  });
};

//register controller
const userRegister = async (req, res) => {
  const { name, email, password } = req.body;

  Usermodel.findOne({ email }).then((user) => {
    if (user) {
      return res.json("user already exists");
    }
  });

  const user = new Usermodel({ name, email, password });
  await user.save();
  res.json("success");
    
};


const getUsers = async (req, res) => {
  try {
    const users = await  Usermodel.find().sort({ createdAt: -1 });
    res.status(200).json({ users });
  } catch (err) {
    res.status(500).json({ error: "Error fetching users: " + err });
  }
};

module.exports = {
  userLogin,
  userRegister,
  getUsers
};
