import Post from "../../db/model/postModel.js";
import User from "../../db/model/userModel.js";
import Comment from "../../db/model/comment.js";
import { Sequelize } from "sequelize";

export const createPost = async(postData) => {
    const { title, content, userId } = postData;

    const newPost = await Post.build({
        title,
        content,
        userId
    });
    await newPost.save();
    return newPost;
}

export const deletePost = async (postId, userId) => {
    const post = await Post.findByPk(postId);

    if (!post) {
        throw new Error("Post not found");
    }

    if (post.userId != userId) {
        throw new Error("Unauthorized: You can only delete your own posts.");
    }

    await post.destroy({ force: true }); // 3l4an el soft delete b true f mknt4 sayfa el t8yeer
    return post;
};

export const getPostsDetails = async () => {
    return await Post.findAll({
        attributes: ["id", "title"],
        include: [
            {
                model: User,
                attributes: ["id", "name"],
            },
            {
                model: Comment,
                attributes: ["id", "content"],
            },
        ],
    });
};

export const countCommentsByPostId = async () => {
    const posts = await Post.findAll({
        attributes: [
            "id",
            "title",
            [Sequelize.fn("COUNT", Sequelize.col("Comments.id")), "commentCount"]
        ],
        include: [
            {
                model: Comment,
                attributes: [],
                required: false
            }
        ],
        group: ["Post.id", "Post.title"]
    });

    return posts;
}
