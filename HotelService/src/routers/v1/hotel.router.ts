import express from 'express';
import { createHotelHandler, deleteHotelHandler, getAllHotelHandler, getHotelByIdHandler } from '../../controller/hotel.controller';
import { validateRequestBody } from '../../validators';
import { hotelSchema } from '../../validators/hotel.validator';

const hotelRouter = express.Router();

hotelRouter.post(
    '/',
    validateRequestBody(hotelSchema),
    createHotelHandler // TODO: Resolve this TS compilation issue
);

hotelRouter.get('/:id', getHotelByIdHandler); // TODO: Resolve this TS compilation issue

hotelRouter.get('/', getAllHotelHandler);

hotelRouter.delete('/:id', deleteHotelHandler);

export default hotelRouter;
