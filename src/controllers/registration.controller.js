import {
    createRegistrationService,
    getAllRegistrationsService
} from "../services/registration.service.js";


// ======================================
// REGISTER PLAYER TO TOURNAMENT
// ======================================

export const createRegistration = async (req, res, next) => {

    try {

        const tournamentId = Number(req.params.id);

        const { playerId } = req.body;

        if (!playerId) {

            return res.status(400).json({

                success: false,

                message: "playerId is required"

            });

        }

        const registration = await createRegistrationService({

            playerId: Number(playerId),

            tournamentId

        });

        res.status(201).json({

            success: true,

            message: "Player registered successfully",

            data: registration

        });

    }

    catch (error) {

        next(error);

    }

};


// ======================================
// GET ALL REGISTRATIONS
// ======================================

export const getRegistrations = async (req, res, next) => {

    try {

        const registrations = await getAllRegistrationsService();

        res.status(200).json({

            success: true,

            count: registrations.length,

            data: registrations

        });

    }

    catch (error) {

        next(error);

    }

};