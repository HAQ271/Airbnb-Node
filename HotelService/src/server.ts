import express from 'express';
import {serverConfig} from './config/index';
import { pingHandler } from './controller/ping.controller';
import pingRouter from './routers/v1/ping.router';
import v1Router from './routers/v1/index.router';
import v2Router from './routers/v2/index.router';
import { genericErrorHandler } from './middlewares/index.middleware';
import logger from './config/logger.config';
import { attachCorrelationMiddleware } from './middlewares/correlation.middleware';
import sequelize from "./db/models/sequelize";
import Hotel from "./db/models/hotels";


const app = express()

// Registering all the Routers and their corresponding routes with out app server object.

app.use(express.json());

app.use(attachCorrelationMiddleware);

app.use('/api/v1', v1Router);
app.use('/api/v2', v2Router);

app.use(genericErrorHandler);


console.log("Environment Variables Loaded");


app.listen(serverConfig.PORT, async () => {
    logger.info(`Server is running on http://localhost:${serverConfig.PORT}`);
    logger.info(`Press Ctrl+C to stop the server.`);

    await sequelize.authenticate(); // Test the connection to the database
    logger.info('Database connection has been established successfully.');

});

