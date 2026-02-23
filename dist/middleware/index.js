"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyMiddleware = void 0;
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
const applyMiddleware = (app) => {
    app.use((0, cors_1.default)());
    app.use((0, morgan_1.default)('dev'));
};
exports.applyMiddleware = applyMiddleware;
