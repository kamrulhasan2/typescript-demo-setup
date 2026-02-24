import http from 'http';
import app from './app';
import { configEnv, connectDB, swaggerDocSetup } from './config';
import { logger } from './utils';

const port: number = configEnv.port;

(function main(){
    try {
        const server = http.createServer(app);
        
        //swagger doc setup
        swaggerDocSetup(app);
        logger.info(`Swagger Doc is ready on: http://localhost:${port}/api-docs`);

        //Database connect
        connectDB();

        server.listen(port,()=>{
            logger.info(`Server is listening on port: ${port}`);
        });

    } catch (error) {
        logger.error(`Error is : ${error}`);
        process.exit(1);
    }

}())