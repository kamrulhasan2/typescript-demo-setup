"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = exports.swaggerDocSetup = exports.configEnv = void 0;
const db_config_1 = require("./db.config");
Object.defineProperty(exports, "connectDB", { enumerable: true, get: function () { return db_config_1.connectDB; } });
const swagger_config_1 = require("./swagger.config");
Object.defineProperty(exports, "swaggerDocSetup", { enumerable: true, get: function () { return swagger_config_1.swaggerDocSetup; } });
const env_config_1 = require("./env.config");
Object.defineProperty(exports, "configEnv", { enumerable: true, get: function () { return env_config_1.configEnv; } });
