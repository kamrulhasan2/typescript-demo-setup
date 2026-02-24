"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const winston_1 = __importDefault(require("winston"));
require("winston-daily-rotate-file");
const rTracer = __importStar(require("cls-rtracer"));
const config_1 = require("../config");
const { combine, timestamp, json, colorize, printf, errors } = winston_1.default.format;
// Industry Best Practice: Custom Dev Format
const devFormat = printf(({ level, message, timestamp, stack, ...meta }) => {
    const rid = rTracer.id();
    const requestId = rid ? `[RequestID: ${rid}]` : '';
    return `${timestamp} ${level}: ${requestId} ${stack || message} ${Object.keys(meta).length ? JSON.stringify(meta) : ''}`;
});
// Create the Logger
const logger = winston_1.default.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    // Standardize error handling and add Request IDs
    format: combine(errors({ stack: true }), timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), json()),
    defaultMeta: { service: 'api-gateway' },
    transports: [
        // 1. Console Transport (Smart Formatting)
        new winston_1.default.transports.Console({
            format: config_1.configEnv.nodeEnv === 'production'
                ? combine(timestamp(), json())
                : combine(colorize(), timestamp(), devFormat)
        }),
        // 2. Rotating File Transport (Prevent Disk Bloat)
        new winston_1.default.transports.DailyRotateFile({
            filename: 'logs/app-%DATE%.log',
            datePattern: 'YYYY-MM-DD',
            zippedArchive: true,
            maxSize: '20m',
            maxFiles: '14d',
            level: 'info'
        }),
        // 3. Error-only File Transport
        new winston_1.default.transports.File({
            filename: 'logs/error.log',
            level: 'error'
        })
    ]
});
exports.default = logger;
