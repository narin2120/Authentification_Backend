const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.route("/register").post(authController.register);// kona ndiro function aya nwalo ndiroha f controller 
router.route("/login").post(authController.login);
router.route("/refresh").get(authController.refresh);// derna get psq yhtaj yjib cookies jwt mn server 
router.route("/logout").post(authController.logout);//post marahch yb3th data
module.exports = router;
