"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = exports.globalErrorHandler = void 0;
const errors_1 = require("./errors");
Object.defineProperty(exports, "globalErrorHandler", { enumerable: true, get: function () { return errors_1.globalErrorHandler; } });
const logger_1 = __importDefault(require("./logger"));
exports.logger = logger_1.default;
