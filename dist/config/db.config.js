"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = void 0;
const utils_1 = require("../utils");
const env_config_1 = require("./env.config");
const mongoose_1 = __importDefault(require("mongoose"));
const connectDB = async () => {
    try {
        await mongoose_1.default.connect(env_config_1.configEnv.mongoUrl);
        utils_1.logger.info("MongoDB connected");
    }
    catch (error) {
        utils_1.logger.error('Database connection failed: -->  ', error);
    }
};
exports.connectDB = connectDB;
