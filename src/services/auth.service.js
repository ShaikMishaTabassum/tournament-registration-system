import prisma from "../config/db.js";
import bcrypt from "bcrypt";

import { generateToken } from "../utils/jwt.js";



// =================================
// REGISTER USER
// =================================

export const registerUserService = async (data) => {

    const existingUser = await prisma.user.findUnique({

        where: {

            email: data.email

        }

    });


    if (existingUser) {

        throw new Error(
            "User with this email already exists"
        );

    }


    const hashedPassword = await bcrypt.hash(

        data.password,

        10

    );


    const user = await prisma.user.create({

        data: {

            name: data.name,

            email: data.email,

            password: hashedPassword,

            role: data.role || "PLAYER"

        }

    });


    const token = generateToken(user);


    return {

        token,

        user: {

            id: user.id,

            name: user.name,

            email: user.email,

            role: user.role

        }

    };

};



// =================================
// LOGIN USER
// =================================

export const loginUserService = async (email, password) => {

    const user = await prisma.user.findUnique({

        where: {

            email

        }

    });


    if (!user) {

        throw new Error(
            "Invalid email or password"
        );

    }


    const isPasswordCorrect = await bcrypt.compare(

        password,

        user.password

    );


    if (!isPasswordCorrect) {

        throw new Error(
            "Invalid email or password"
        );

    }


    const token = generateToken(user);


    return {

        token,

        user: {

            id: user.id,

            name: user.name,

            email: user.email,

            role: user.role

        }

    };

};

