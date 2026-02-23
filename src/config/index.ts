import { connectDB } from './db.config';
import { swaggerDocSetup } from './swagger.config';
import { configEnv } from "./env.config";

export {
    configEnv,
    swaggerDocSetup,
    connectDB,
}