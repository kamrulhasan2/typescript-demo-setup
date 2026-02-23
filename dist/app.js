"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const utils_1 = require("./utils");
const middleware_1 = require("./middleware");
//create express app
const app = (0, express_1.default)();
//setup middleware
app.use(express_1.default.json());
app.use(express_1.default.text());
app.use(express_1.default.urlencoded({ extended: false }));
//call default all middleware
(0, middleware_1.applyMiddleware)(app);
app.get('/health', (_req, res) => {
    res.status(200).json({
        code: 200,
        success: true,
        message: 'ok'
    });
});
app.post('/api/v1/articles', (req, res) => {
    res.status(201).json({
        message: 'okk'
    });
});
app.use(utils_1.globalErrorHandler);
exports.default = app;
