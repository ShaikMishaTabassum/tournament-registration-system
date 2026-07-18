import express from "express";

import {
    createRegistration,
    getRegistrations
} from "../controllers/registration.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

router.get(
    "/",
    authMiddleware,
    getRegistrations
);

router.post(
    "/",
    authMiddleware,
    createRegistration
);

export default router;

