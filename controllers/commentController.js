import Comment from "../models/Comment.js";

export const addComment = async (req, res) => {
  try {
    const { text, post } = req.body;
    const user = req.user.id;
    const comment = await Comment.create({ text, post, user });
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getCommentsByPost = async (req, res) => {
  try {
    const comments = await Comment.find({ post: req.params.postId }).populate("user", "name").sort({ createdAt: -1 });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
