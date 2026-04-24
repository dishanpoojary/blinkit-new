const express = require("express");

const router = express.Router();


const { userLogin, userRegister, getUsers } = require("../controller/userController");


//user login and register router

router.post("/login", userLogin);

router.post("/register", userRegister);
router.get("/all", getUsers);


module.exports = router;