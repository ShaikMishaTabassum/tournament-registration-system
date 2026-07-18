import express from "express";

import {
    createTournament,
    getTournaments,
    getTournament,
    updateTournament,
    deleteTournament,
    getTournamentPlayers,
    getLeaderboard,
    getPlayerRank
} from "../controllers/tournament.controller.js";

import { createRegistration } from "../controllers/registration.controller.js";
import { createScore } from "../controllers/score.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";
import authorize from "../middleware/role.middleware.js";

const router = express.Router();

// ======================================================
// PUBLIC ROUTES
// ======================================================

// Get all tournaments
router.get(
    "/",
    getTournaments
);

// Get tournament by ID
router.get(
    "/:id",
    getTournament
);

// Get all registered players in a tournament
router.get(
    "/:id/players",
    getTournamentPlayers
);

// Leaderboard
router.get(
    "/:id/leaderboard",
    getLeaderboard
);

// Player Rank
router.get(
    "/:id/player/:playerId",
    getPlayerRank
);

// ======================================================
// PLAYER ROUTES
// ======================================================

// Register player to tournament
router.post(
    "/:id/register",
    authMiddleware,
    createRegistration
);

// Submit / Update score
router.post(
    "/:id/score",
    authMiddleware,
    createScore
);

// ======================================================
// ADMIN ROUTES
// ======================================================

// Create tournament
router.post(
    "/",
    authMiddleware,
    authorize("ADMIN"),
    createTournament
);

// Update tournament
router.put(
    "/:id",
    authMiddleware,
    authorize("ADMIN"),
    updateTournament
);

// Delete tournament
router.delete(
    "/:id",
    authMiddleware,
    authorize("ADMIN"),
    deleteTournament
);

export default router;