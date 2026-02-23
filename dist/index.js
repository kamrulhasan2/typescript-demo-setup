"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const app_1 = __importDefault(require("./app"));
const config_1 = require("./config");
const port = config_1.configEnv.port;
(function main() {
    try {
        const server = http_1.default.createServer(app_1.default);
        //swagger doc setup
        (0, config_1.swaggerDocSetup)(app_1.default);
        console.log(`Swagger Doc is ready on: http://localhost:${port}/api-docs`);
        //Database connect
        (0, config_1.connectDB)();
        server.listen(port, () => {
            console.log(`Server is lisiting on : ${port}`);
        });
    }
    catch (error) {
        console.log(`Error is : ${error}`);
        process.exit(1);
    }
}());
