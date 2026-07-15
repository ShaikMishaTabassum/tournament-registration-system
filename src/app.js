import express from 'express';
import cors from 'cors';
import pinoHttp from 'pino-http';

import logger from './utils/logger.js';

import notFound from './middleware/notFound.js';
import errorHandler from './middleware/errorHandler.js';


const app = express();


// Middleware

app.use(
  cors(),
);

app.use(
  express.json(),
);

app.use(
  express.urlencoded({
    extended: true,
  }),
);


app.use(
  pinoHttp({
    logger,
  }),
);


// Health Check

app.get('/health', (req, res) => {

  res.status(200).json({

    success: true,

    message:
      'Tournament API is running',

    timestamp:
      new Date().toISOString(),

  });

});


// 404 Handler

app.use(notFound);


// Error Handler

app.use(errorHandler);


export default app;