import {Request, Response, NextFunction} from 'express';
import logger from './logger';

export interface AppError extends Error {
    status?: number
}

const globalErrorHandler =(
    err: AppError,
    _req: Request,
    res: Response,
    _next: NextFunction
)=> {
    logger.error(err.message, err);
    res.status(err.status || 500).json({
        message: err.message || `Internal Server Error`
    })
}

export {
    globalErrorHandler,
}