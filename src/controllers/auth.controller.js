import {
    registerUserService,
    loginUserService
} from "../services/auth.service.js";



// =================================
// REGISTER USER
// =================================

export const registerUser = async (req, res, next) => {

    try {

        const {
            name,
            email,
            password,
            role
        } = req.body;


        if (!name || !email || !password) {

            return res.status(400).json({

                success: false,

                message: "Name, email and password are required"

            });

        }


        const result = await registerUserService({

            name,
            email,
            password,
            role

        });


        res.status(201).json({

            success: true,

            message: "User registered successfully",

            data: result

        });

    }

    catch (error) {

        next(error);

    }

};



// =================================
// LOGIN USER
// =================================

export const loginUser = async (req, res, next) => {

    try {

        const {
            email,
            password
        } = req.body;


        if (!email || !password) {

            return res.status(400).json({

                success: false,

                message: "Email and password are required"

            });

        }


        const result = await loginUserService(

            email,
            password

        );


        res.status(200).json({

            success: true,

            message: "Login successful",

            data: result

        });

    }

    catch (error) {

        next(error);

    }

};

