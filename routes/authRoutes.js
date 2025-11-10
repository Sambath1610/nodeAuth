import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { registerUser, loginUser, userGetAll } from "../controllers/authController.js";

const router = express.Router();

router.get("/users", userGetAll);
router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/me", verifyToken, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user
  });
});


export default router;