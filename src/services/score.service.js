import prisma from "../config/db.js";

// ======================================
// CREATE / UPDATE SCORE
// ======================================

export const createScoreService = async (data) => {

    const { playerId, tournamentId, score } = data;

    // Validate score
    if (score < 0) {
        throw new Error("Invalid score");
    }

    // Check player exists
    const player = await prisma.player.findUnique({
        where: {
            id: playerId
        }
    });

    if (!player) {
        throw new Error("Player not found");
    }

    // Check tournament exists
    const tournament = await prisma.tournament.findUnique({
        where: {
            id: tournamentId
        }
    });

    if (!tournament) {
        throw new Error("Tournament not found");
    }

    // Check registration
    const registration = await prisma.registration.findUnique({
        where: {
            playerId_tournamentId: {
                playerId,
                tournamentId
            }
        }
    });

    if (!registration) {
        throw new Error("Player not registered for this tournament");
    }

    // Check existing score
    const existingScore = await prisma.score.findUnique({
        where: {
            playerId_tournamentId: {
                playerId,
                tournamentId
            }
        }
    });

    // Assignment Requirement:
    // Re-submission updates previous score

    if (existingScore) {

        return await prisma.score.update({

            where: {
                playerId_tournamentId: {
                    playerId,
                    tournamentId
                }
            },

            data: {
                score
            },

            include: {
                player: true,
                tournament: true
            }

        });

    }

    // Create new score

    return await prisma.score.create({

        data: {
            playerId,
            tournamentId,
            score
        },

        include: {
            player: true,
            tournament: true
        }

    });

};

// ======================================
// GET ALL SCORES
// ======================================

export const getAllScoresService = async () => {

    return await prisma.score.findMany({

        include: {
            player: true,
            tournament: true
        },

        orderBy: {
            score: "desc"
        }

    });

};

// ======================================
// GET SCORE BY ID
// ======================================

export const getScoreByIdService = async (id) => {

    return await prisma.score.findUnique({

        where: {
            id
        },

        include: {
            player: true,
            tournament: true
        }

    });

};

// ======================================
// UPDATE SCORE
// ======================================

export const updateScoreService = async (id, data) => {

    if (data.score !== undefined && data.score < 0) {
        throw new Error("Invalid score");
    }

    return await prisma.score.update({

        where: {
            id
        },

        data,

        include: {
            player: true,
            tournament: true
        }

    });

};

// ======================================
// DELETE SCORE
// ======================================

export const deleteScoreService = async (id) => {

    return await prisma.score.delete({

        where: {
            id
        }

    });

};

// ======================================
// TOURNAMENT LEADERBOARD
// ======================================

export const getLeaderboardService = async (tournamentId) => {

    const tournament = await prisma.tournament.findUnique({
        where: {
            id: tournamentId
        }
    });

    if (!tournament) {
        throw new Error("Tournament not found");
    }

    return await prisma.score.findMany({

        where: {
            tournamentId
        },

        include: {
            player: true
        },

        orderBy: [
            {
                score: "desc"
            },
            {
                updatedAt: "asc"
            }
        ]

    });

};

// ======================================
// PLAYER RANK
// ======================================

export const getPlayerRankService = async (tournamentId, playerId) => {

    const leaderboard = await prisma.score.findMany({

        where: {
            tournamentId
        },

        orderBy: {
            score: "desc"
        }

    });

    const index = leaderboard.findIndex(
        player => player.playerId === playerId
    );

    if (index === -1) {
        throw new Error("Player score not found");
    }

    return {

        rank: index + 1,

        score: leaderboard[index].score

    };

};