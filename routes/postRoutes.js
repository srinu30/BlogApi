import express from "express";
import { createPost, getAllPosts, getPostById } from "../controllers/postController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.post("/", protect, createPost);
router.get("/", getAllPosts);
router.get("/:id", getPostById);

export default router;
