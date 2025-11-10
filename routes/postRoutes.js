import express from "express";
import { verifyToken } from "../middleware/authMiddleware.js";
import { createPost, allPosts, updatePost, deletePost } from "../controllers/postController.js";

const router = express.Router();

router.get("/", allPosts);
router.post("/", verifyToken, createPost);
router.put("/:id", verifyToken, updatePost);
router.delete("/:id", verifyToken, deletePost);

export default router;