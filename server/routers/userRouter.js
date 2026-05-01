const express = require("express");
const { userLogin, userRegister, getUsers } = require("../controller/userController");

const router = express.Router();

router.post("/login", userLogin);
router.post("/register", userRegister);
router.get("/all", getUsers);

module.exports = router;
