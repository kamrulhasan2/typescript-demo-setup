import http from 'http';
import app from './app';
import { configEnv, connectDB, swaggerDocSetup } from './config';

const port: number = configEnv.port;

(function main(){
    try {
        const server = http.createServer(app);
        
        //swagger doc setup
        swaggerDocSetup(app);
        console.log(`Swagger Doc is ready on: http://localhost:${port}/api-docs`);

        //Database connect
        connectDB();

        server.listen(port,()=>{
            console.log(`Server is lisiting on : ${port}`);
        });

    } catch (error) {
        console.log(`Error is : ${error}`);
        process.exit(1);
    }

}())