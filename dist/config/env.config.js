"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.configEnv = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.configEnv = {
    port: Number(process.env.PORT) || 4001,
    nodeEnv: process.env.NODE_ENV || 'development',
    mongoUrl: process.env.MONGODB_URL || ''
};
