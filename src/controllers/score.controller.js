import {
    createScoreService,
    getAllScoresService,
    getScoreByIdService,
    updateScoreService,
    deleteScoreService,
    getLeaderboardService
} from "../services/score.service.js";


// ======================================
// SUBMIT SCORE
// ======================================

export const createScore = async (req, res, next) => {

    try {

        const tournamentId = Number(req.params.id);

        const {
            playerId,
            score
        } = req.body;

        if (!playerId || score === undefined) {

            return res.status(400).json({

                success: false,

                message: "playerId and score are required"

            });

        }

        const newScore = await createScoreService({

            playerId: Number(playerId),

            tournamentId,

            score: Number(score)

        });

        res.status(201).json({

            success: true,

            message: "Score submitted successfully",

            data: newScore

        });

    }

    catch (error) {

        next(error);

    }

};


// ======================================
// GET ALL SCORES
// ======================================

export const getScores = async (req, res, next) => {

    try {

        const scores = await getAllScoresService();

        res.status(200).json({

            success: true,

            count: scores.length,

            data: scores

        });

    }

    catch (error) {

        next(error);

    }

};


// ======================================
// GET SCORE BY ID
// ======================================

export const getScore = async (req, res, next) => {

    try {

        const score = await getScoreByIdService(

            Number(req.params.id)

        );

        if (!score) {

            return res.status(404).json({

                success: false,

                message: "Score not found"

            });

        }

        res.status(200).json({

            success: true,

            data: score

        });

    }

    catch (error) {

        next(error);

    }

};


// ======================================
// UPDATE SCORE
// ======================================

export const updateScore = async (req, res, next) => {

    try {

        const updatedScore = await updateScoreService(

            Number(req.params.id),

            req.body

        );

        res.status(200).json({

            success: true,

            message: "Score updated successfully",

            data: updatedScore

        });

    }

    catch (error) {

        next(error);

    }

};


// ======================================
// DELETE SCORE
// ======================================

export const deleteScore = async (req, res, next) => {

    try {

        await deleteScoreService(

            Number(req.params.id)

        );

        res.status(200).json({

            success: true,

            message: "Score deleted successfully"

        });

    }

    catch (error) {

        next(error);

    }

};


// ======================================
// TOURNAMENT LEADERBOARD
// ======================================

export const getLeaderboard = async (req, res, next) => {

    try {

        const leaderboard = await getLeaderboardService(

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