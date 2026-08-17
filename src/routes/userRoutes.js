const express = require("express");

const {createUser, getUsers, getUserById, updateUser, deleteUser, getProfile} = require("../controllers/userController");

const authMiddleware = require("../middleware/authMiddleware");
const router  = express.Router();


router.post("/", createUser);

router.get("/", authMiddleware,getUsers);

router.get("/profile", authMiddleware, getProfile);

router.get("/:id", getUserById);

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);


module.exports = router;