const Post = require("../models/postCollection");
const Like = require("../models/likeCollection");

exports.createLike = async (req, res) => {
    try{
        //Fetch the data from the body
        const {post, user} = req.body;

        //Create a Like object
        const like = new Like({
            post, user
        }) ;

        // Save the Like into database
        const saveLikes = await like.save();

        const updatedpostLike = await Post.findByIdAndUpdate(post, {$push: {likes: saveLikes._id}}, {new : true})
            .populate("likes")
            .exec();
        res.json({
            post: updatedpostLike,
        });
    }
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500).json({
            success: false,
            data: "Internal server error",
            message: err.message,
        })
    }
}