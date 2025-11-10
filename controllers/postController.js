import Post from "../models/postModel.js";

export const allPosts = async (req, res) => {
    try{
        const posts = await Post.find().populate("author", "name email");
        res.status(200).json({ success: true, posts });
    }catch(error){
        res.status(500).json({ message: error.message });
    }
}
export const createPost = async (req, res) => {
    try {

        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({ message: "Title and content are required" });
        }

        const post = await Post.create({
            title,
            content,
            author: req.user._id,
        });

        res.status(201).json({ success: true, message: "Post created successfully", post });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

export const updatePost = async (req, res) => {

    try {
        const { id } = req.params;
        const { title, content } = req.body;

        if (!title || !content) {
            return res.status(400).json({ message: "Title and content are required" });
        }

        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        console.log("1",post.author.toString(),"2", req.user._id.toString());

        if(post.author.toString() !== req.user._id.toString()){
            return res.status(401).json({ message: "You are not authorized to update this post" });
        }

        post.title = title;
        post.content = content;

        await post.save();

        res.status(200).json({ success: true, message: "Post updated successfully", post });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

}

export const deletePost = async (req, res) => {

    try {
        const { id } = req.params;

        const post = await Post.findById(id);

        if (!post) {
            return res.status(404).json({ message: "Post not found" });
        }

        if(post.author.toString() !== req.user._id.toString()){
            return res.status(401).json({ message: "You are not authorized to delete this post" });
        }

        await post.deleteOne();

        res.status(200).json({ success: true, message: "Post deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

}

