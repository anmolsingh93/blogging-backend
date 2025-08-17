const Post = require("../models/postCollection")
const Comment = require("../models/commentCollection")

exports.createComment = async (req, res) =>{
    try{
        //Fetch the data from the body
        const {post, user, body} = req.body;

        //create a comment object
        const comment = new Comment({
            post, user, body
        });

        //Save the comment into database 
        const saveComment = await comment.save();

        const updatedPost = await Post.findByIdAndUpdate(post,{ $push: { comments: saveComment._id } },{ new: true }).populate("comments").exec();
        
        res.json({
            post: updatedPost,
        }); 
    }   
    catch(err){
        console.error(err);
        console.log(err);
        res.status(500).json({
            success: false,
            data: "Internal server error",
            message: err.message,
        });
    }
}