import { Router } from "express";
import { findUserByEmail, findUserByPK, signup, updateUser } from "./signup.service.js";

const router = Router();

router.post("/signup", async (req, res) => {
    try {
        const result = await signup(req.body);
        res.status(201).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const result = await updateUser(id, req.body);
        if (!result) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get("/by-email", async (req, res) => {
    try {
        const { email } = req.query;
        const result = await findUserByEmail(email);
        if (result.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

router.get('/:id', async (req,res) => {
    try {
        const { id } = req.params;
        const result = await findUserByPK(id);
        if (!result) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json(result);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})
export default router;