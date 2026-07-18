import {
    createTournamentService,
    getAllTournamentsService,
    getTournamentByIdService,
    updateTournamentService,
    deleteTournamentService,
    getTournamentPlayersService
} from "../services/tournament.service.js";

import {
    getLeaderboardService,
    getPlayerRankService
} from "../services/score.service.js";


// =================================
// CREATE TOURNAMENT
// =================================

export const createTournament = async (req, res, next) => {

    try {

        const {
            name,
            maxPlayers
        } = req.body;

        if (!name || !maxPlayers) {

            return res.status(400).json({

                success: false,

                message: "Name and maxPlayers are required"

            });

        }

        if (Number(maxPlayers) <= 0) {

            return res.status(400).json({

                success: false,

                message: "maxPlayers must be greater than 0"

            });

        }

        const tournament = await createTournamentService({

            name,

            maxPlayers: Number(maxPlayers)

        });

        res.status(201).json({

            success: true,

            message: "Tournament created successfully",

            data: tournament

        });

    }

    catch (error) {

        next(error);

    }

};


// =================================
// GET ALL TOURNAMENTS
// =================================

export const getTournaments = async (req, res, next) => {

    try {

        const tournaments =
            await getAllTournamentsService();

        res.status(200).json({

            success: true,

            count: tournaments.length,

            data: tournaments

        });

    }

    catch (error) {

        next(error);

    }

};


// =================================
// GET SINGLE TOURNAMENT
// =================================

export const getTournament = async (req, res, next) => {

    try {

        const tournament =
            await getTournamentByIdService(
                Number(req.params.id)
            );

        if (!tournament) {

            return res.status(404).json({

                success: false,

                message: "Tournament not found"

            });

        }

        res.status(200).json({

            success: true,

            data: tournament

        });

    }

    catch (error) {

        next(error);

    }

};


// =================================
// GET PLAYERS IN TOURNAMENT
// =================================

export const getTournamentPlayers = async (req, res, next) => {

    try {

        const tournament =
            await getTournamentPlayersService(
                Number(req.params.id)
            );

        if (!tournament) {

            return res.status(404).json({

                success: false,

                message: "Tournament not found"

            });

        }

        const players =
            tournament.registrations.map(
                registration => registration.player
            );

        res.status(200).json({

            success: true,

            count: players.length,

            data: players

        });

    }

    catch (error) {

        next(error);

    }

};


// =================================
// TOURNAMENT LEADERBOARD
// =================================

export const getLeaderboard = async (req, res, next) => {

    try {

        const leaderboard =
            await getLeaderboardService(
                Number(req.params.id)
            );

        res.status(200).json({

            success: true,

            count: leaderboard.length,

            data: leaderboard

        });

    }

    catch (error) {

        next(error);

    }

};


// =================================
// PLAYER RANK
// =================================

export const getPlayerRank = async (req, res, next) => {

    try {

        const tournamentId = Number(req.params.id);

        const playerId = Number(req.params.playerId);

        const result = await getPlayerRankService(

            tournamentId,

            playerId

        );

        res.status(200).json({

            success: true,

            data: result

        });

    }

    catch (error) {

        next(error);

    }

};


// =================================
// UPDATE TOURNAMENT
// =================================

export const updateTournament = async (req, res, next) => {

    try {

        const tournament =
            await updateTournamentService(

                Number(req.params.id),

                req.body

            );

        res.status(200).json({

            success: true,

            message: "Tournament updated successfully",

            data: tournament

        });

    }

    catch (error) {

        next(error);

    }

};


// =================================
// DELETE TOURNAMENT
// =================================

export const deleteTournament = async (req, res, next) => {

    try {

        await deleteTournamentService(

            Number(req.params.id)

        );

        res.status(200).json({

            success: true,

            message: "Tournament deleted successfully"

        });

    }

    catch (error) {

        next(error);

    }

};