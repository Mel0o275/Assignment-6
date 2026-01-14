import Post from "../../db/model/postModel.js";
import User from "../../db/model/userModel.js";
import Comment from "../../db/model/comment.js";
import { Op } from "sequelize";

export const createComment = async (commentsArray) => {
    const created = await Comment.bulkCreate(commentsArray, {
        validate: true,
        returning: true,
    });
    return created;
};


export const updateComment = async (commentId, userId, content) => {
    const comment = await Comment.findByPk(commentId);
    if (!comment) {
        throw new Error("Comment not found!");
    }
    if (comment.userId != userId) {
        throw new Error("Unauthorized to update this comment!");
    }

    comment.content = content;
    await comment.save();
    return comment;
}

export const findOrCreateComment = async (userId, postId, content) => {
    const [comment, created] = await Comment.findOrCreate({
        where: { userId, postId, content },
        defaults: { userId, postId, content },
    });

    return { comment, created };
};


export const countMatchingComments = async (keyword) => {
    const result = await Comment.findAndCountAll({
        where: {
            content: { [Op.like]: `%${keyword}%` },
        },
        attributes: { exclude: ["deletedAt"] },
    });

    return { count: result.count, comments: result.rows };
};

export const getRecentComments = async (postId) => {
    const comments = await Comment.findAll({
        where: { postId },
        order: [['createdAt', 'DESC']],
        limit: 3,
        attributes: { exclude: ['deletedAt'] }
    });
    return comments;
};

export const gerSpecificComment = async (commentId) => {
    const comment = await Comment.findByPk(commentId, {
        attributes: { exclude: ['deletedAt'] },
        include: [
            {
                model: User,
                attributes: ['id', 'name', 'email']
            },
            {
                model: Post,
                attributes: ['id', 'title', 'content']
            }
        ]
    });
    if (!comment) {
        throw new Error("Comment not found!");
    }
    return comment;
}