"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = void 0;
const logger_1 = __importDefault(require("./logger"));
const globalErrorHandler = (err, _req, res, _next) => {
    logger_1.default.error(err.message, err);
    res.status(err.status || 500).json({
        message: err.message || `Internal Server Error`
    });
};
exports.globalErrorHandler = globalErrorHandler;
