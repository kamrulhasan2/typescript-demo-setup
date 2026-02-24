import cors from 'cors';
import morgan from 'morgan';
import { logger } from '../utils';
import * as rTracer from 'cls-rtracer';

export const applyMiddleware = (app: any) => {
    app.use(cors());

    // 1. Assign a Request ID to every incoming request
    app.use(rTracer.expressMiddleware());

    // Bridge Morgan (HTTP) to Winston
    app.use(morgan(':method :url :status - :response-time ms', {
        stream: {
            write: (message) => logger.http(message.trim())
        }
    }));
}