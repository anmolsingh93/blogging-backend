const express = require("express");
const router = express.Router();

//import controller
const { createComment } = require("../controllers/comments")
const {createLike } = require("../controllers/like");
const { createPost, allPost } = require("../controllers/post");

//create mapping
router.post("/comments/create", createComment);
router.post("/likes/create", createLike);
router.post("/posts/create", createPost);
router.get("/posts", allPost);

module.exports = router;