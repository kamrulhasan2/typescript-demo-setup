"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.globalErrorHandler = void 0;
const globalErrorHandler = (err, _req, res, _next) => {
    console.error(err);
    res.status(err.status || 500).json({
        message: err.message || `Internal Server Error`
    });
};
exports.globalErrorHandler = globalErrorHandler;
