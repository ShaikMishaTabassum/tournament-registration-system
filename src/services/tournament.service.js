import prisma from "../config/db.js";



// CREATE

export const createTournamentService = async(data)=>{


    return await prisma.tournament.create({

        data

    });


};





// GET ALL

export const getAllTournamentsService = async()=>{


    return await prisma.tournament.findMany({

        orderBy:{

            createdAt:"desc"

        }

    });


};





// GET BY ID

export const getTournamentByIdService = async(id)=>{


    return await prisma.tournament.findUnique({

        where:{
            id
        }

    });


};





// UPDATE

export const updateTournamentService = async(id,data)=>{


    return await prisma.tournament.update({

        where:{
            id
        },

        data

    });


};





// DELETE

export const deleteTournamentService = async(id)=>{


    return await prisma.tournament.delete({

        where:{
            id
        }

    });


};

export const getTournamentPlayersService = async (id) => {

    const tournament = await prisma.tournament.findUnique({

        where: {
            id
        },

        include: {

            registrations: {

                include: {

                    player: true

                }

            }

        }

    });


    return tournament;

};

