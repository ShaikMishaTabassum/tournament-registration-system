import app from './app.js';

import env from './config/env.js';

import logger from './utils/logger.js';

import prisma from './config/db.js';


const startServer = async () => {

  try {

    await prisma.$connect();

    logger.info(
      'Database connected successfully',
    );


    app.listen(
      env.PORT,
      () => {

        logger.info(
          `Server running on port ${env.PORT}`,
        );

      },
    );


  } catch (error) {

    logger.error(error);

    process.exit(1);

  }

};


startServer();

