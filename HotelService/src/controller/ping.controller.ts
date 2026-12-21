import { NextFunction, Request, Response } from "express";
import fs from "fs/promises"
import { NotFoundError } from "../utils/errors/app.error";
import logger from "../config/logger.config";


export const pingHandler = async (req: Request, res: Response, next: NextFunction) => {

      try {
            // await fs.readFile("sample");

            logger.info("Ping Request is Received");
            res.status(200).json({ message: "Pong !" });
      }
      catch (error) {
            throw new NotFoundError("File Not Found !!!");
      }

}