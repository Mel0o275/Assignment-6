import { Router } from "express";
import { countMatchingComments, createComment, findOrCreateComment, gerSpecificComment, getRecentComments, updateComment } from "./comment.service.js";

const router = Router();

router.post('/comments', async(req, res) => {
    try {
        const result = await createComment(req.body);
        res.status(201).json({message: "Comment created successfully", comment: result});
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})

router.patch('/comments/:id', async(req, res) => {
    try {
        const commentId = req.params.id;
        const result = await updateComment(commentId, req.body.userId, req.body.content);
        res.status(200).json({message: "Comment updated successfully", comment: result});
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})

router.post('/comments/find-or-create', async(req, res) => {
    try {
        const result = await findOrCreateComment(req.body.userId, req.body.postId, req.body.content);
        res.status(200).json({message: result});
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})

router.get('/comments/search', async(req, res) => {
    try {
        const { keyword } = req.query;
        const result = await countMatchingComments(keyword);
        res.status(200).json({message: result});
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get('/comments/newest/:postId', async(req, res) => {
    try {
        const { postId } = req.params;
        const result = await getRecentComments(postId);
        res.status(200).json({ message: result });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }    
})

router.get('/comments/details/:id', async(req, res) => {
    try {
        const {id} = req.params;
        const result = await gerSpecificComment(id);
        res.status(200).json({ message: result });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default router;