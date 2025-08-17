const Post = require("../models/postCollection");

exports.createPost = async (req, res) => {
    try {
        const { title, body } = req.body;

        const newPost = new Post({
            title,
            body
        });

        const savePost = await newPost.save();

        res.json({   
            success: true,
            post: savePost,
        });
    } 
    catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            data: "Internal server error in creating post",
            message: err.message,
        });
    }
};


exports.allPost = async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("likes")
            .populate("comments") // will now work
            .exec();

        res.json({ success: true, posts });
    } catch (err) {
        console.error(err);
        res.status(500).json({
            success: false,
            data: "Internal server error in fetching posts",
            message: err.message,
        });
    }
};
