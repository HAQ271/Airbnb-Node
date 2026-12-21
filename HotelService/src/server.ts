import express from 'express';
import {serverConfig} from './config/index';
import { pingHandler } from './controller/ping.controller';
import pingRouter from './routers/v1/ping.router';
import v1Router from './routers/v1/index.router';
import v2Router from './routers/v2/index.router';
import { genericErrorHandler } from './middlewares/index.middleware';
import logger from './config/logger.config';
import { attachCorrelationMiddleware } from './middlewares/correlation.middleware';

const app = express()

// Registering all the Routers and their corresponding routes with out app server object.

app.use(express.json());

app.use(attachCorrelationMiddleware);

app.use('/api/v1', v1Router);
app.use('/api/v2', v2Router);

app.use(genericErrorHandler);


console.log("Environment Variables Loaded");


app.listen(serverConfig.PORT, () =>{
    logger.info(`Server is Running on http://localhost:${serverConfig.PORT}`);
    logger.info(`Press Ctrl+C to Stop the Server`, {"name" : "Hafiz Abdul Qadir"});
});

