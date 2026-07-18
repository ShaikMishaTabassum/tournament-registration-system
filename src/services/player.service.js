import prisma from "../config/db.js";



export const createPlayer = async (data) => {

    const existingPlayer = await prisma.player.findUnique({

        where: {
            email: data.email
        }

    });


    if (existingPlayer) {

        throw new Error(
            "Player with this email already exists"
        );

    }


    const player = await prisma.player.create({

        data

    });


    return player;

};




export const getAllPlayers = async () => {

    return await prisma.player.findMany({

        orderBy: {

            createdAt: "desc"

        }

    });

};

