import express from "express";

import {
    createScore,
    getScores,
    getScore,
    updateScore,
    deleteScore
} from "../controllers/score.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

const router = express.Router();

// Public

router.get(
    "/",
    getScores
);

router.get(
    "/:id",
    getScore
);

// Admin Only

router.post(
    "/",
    authMiddleware,
    authorize("ADMIN"),
    createScore
);

router.put(
    "/:id",
    authMiddleware,
    authorize("ADMIN"),
    updateScore
);

router.delete(
    "/:id",
    authMiddleware,
    authorize("ADMIN"),
    deleteScore
);

export default router;

