import { Router } from "express";
import { countCommentsByPostId, createPost, deletePost, getPostsDetails } from "./post.service.js";

const router = Router();

router.post("/post", async(req, res) => {
    try {
        const result = await createPost(req.body);
        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})

router.delete("/post/:id", async(req, res) => {
    try {
        const postId = req.params.id;
        const userId = req.body.userId;
        const result = await deletePost(postId, userId);
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})

router.get("/post/details", async (req, res) => {
    try {
        const result = await getPostsDetails();
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get('/post/comment-count/', async (req, res) => {
    try {
        const result = await countCommentsByPostId();
        res.status(200).json({ commentCount: result });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})
export default router;