"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const app_1 = __importDefault(require("./app"));
const config_1 = require("./config");
const utils_1 = require("./utils");
const port = config_1.configEnv.port;
(function main() {
    try {
        const server = http_1.default.createServer(app_1.default);
        //swagger doc setup
        (0, config_1.swaggerDocSetup)(app_1.default);
        utils_1.logger.info(`Swagger Doc is ready on: http://localhost:${port}/api-docs`);
        //Database connect
        (0, config_1.connectDB)();
        server.listen(port, () => {
            utils_1.logger.info(`Server is listening on port: ${port}`);
        });
    }
    catch (error) {
        utils_1.logger.error(`Error is : ${error}`);
        process.exit(1);
    }
}());
