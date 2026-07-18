import prisma from "../config/db.js";


// REGISTER PLAYER TOURNAMENT

export const createRegistrationService = async(data)=>{


    const {
        playerId,
        tournamentId
    } = data;



    // Check player exists

    const player =
    await prisma.player.findUnique({

        where:{
            id:playerId
        }

    });



    if(!player){

        throw new Error(
            "Player not found"
        );

    }




    // Check tournament exists

    const tournament =
    await prisma.tournament.findUnique({

        where:{
            id:tournamentId
        }

    });



    if(!tournament){

        throw new Error(
            "Tournament not found"
        );

    }





    // Check duplicate registration

    const existingRegistration =
    await prisma.registration.findUnique({

        where:{

            playerId_tournamentId:{
                playerId,
                tournamentId
            }

        }

    });



    if(existingRegistration){

        throw new Error(
            "Player already registered in this tournament"
        );

    }





    // Check tournament capacity

    const totalPlayers =
    await prisma.registration.count({

        where:{
            tournamentId
        }

    });



    if(totalPlayers >= tournament.maxPlayers){

        throw new Error(
            "Tournament is full"
        );

    }





    // Create registration

    return await prisma.registration.create({

        data:{
            playerId,
            tournamentId
        },


        include:{

            player:true,

            tournament:true

        }

    });


};

export const getAllRegistrationsService = async()=>{


    return await prisma.registration.findMany({

        include:{

            player:true,

            tournament:true

        },


        orderBy:{

            createdAt:"desc"

        }

    });


};

