import express from "express";
import cors from "cors";
import pinoHttp from "pino-http";

import logger from "./utils/logger.js";

import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

import authRoutes from "./routes/auth.routes.js";
import playerRoutes from "./routes/player.routes.js";
import tournamentRoutes from "./routes/tournament.routes.js";
import registrationRoutes from "./routes/registration.routes.js";
import scoreRoutes from "./routes/score.routes.js";

const app = express();


// =================================
// Global Middleware
// =================================

app.use(
    cors({
        origin: "*",
        methods: [
            "GET",
            "POST",
            "PUT",
            "DELETE"
        ],
        allowedHeaders: [
            "Content-Type",
            "Authorization"
        ]
    })
);

app.use(
    express.json()
);

app.use(
    express.urlencoded({
        extended: true
    })
);

app.use(
    pinoHttp({
        logger
    })
);


// =================================
// Health Check
// =================================

app.get(
    "/health",
    (req, res) => {

        res.status(200).json({

            success: true,

            message: "Tournament Registration API is running",

            timestamp: new Date().toISOString()

        });

    }
);


// =================================
// API Routes
// =================================


// ---------------------------------
// Authentication APIs
// ---------------------------------

app.use(
    "/api/auth",
    authRoutes
);


// ---------------------------------
// Player Management APIs
// ---------------------------------

app.use(
    "/api/players",
    playerRoutes
);


// ---------------------------------
// Tournament Management APIs
// ---------------------------------

app.use(
    "/api/tournaments",
    tournamentRoutes
);


// ---------------------------------
// Registration Management APIs
// ---------------------------------

app.use(
    "/api/registrations",
    registrationRoutes
);


// ---------------------------------
// Score Management APIs
// ---------------------------------

app.use(
    "/api/scores",
    scoreRoutes
);


// =================================
// 404 Handler
// =================================

app.use(
    notFound
);


// =================================
// Global Error Handler
// =================================

app.use(
    errorHandler
);

export default app;

