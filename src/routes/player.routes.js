import express from "express";

import {
    createPlayerController,
    getPlayersController
} from "../controllers/player.controller.js";

const router = express.Router();

router.get(
    "/",
    getPlayersController
);

router.post(
    "/",
    createPlayerController
);

export default router;

