import {
    createPlayer,
    getAllPlayers
} from "../services/player.service.js";



export const createPlayerController = async (req, res, next) => {

    try {

        const player = await createPlayer(req.body);

        res.status(201).json({

            success: true,

            message: "Player created successfully",

            data: player

        });

    } catch (error) {

        next(error);

    }

};



export const getPlayersController = async (req, res, next) => {

    try {

        const players = await getAllPlayers();

        res.status(200).json({

            success: true,

            data: players

        });

    } catch (error) {

        next(error);

    }

};

