"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.throwDebuggableError = throwDebuggableError;
const common_1 = require("@nestjs/common");
function throwDebuggableError(error, fallbackMessage) {
    console.error(fallbackMessage, error);
    if (error instanceof common_1.HttpException) {
        throw error;
    }
    const dbError = error;
    if (process.env.NODE_ENV === 'development') {
        throw new common_1.BadRequestException({
            message: dbError.message || fallbackMessage,
            code: dbError.code || null,
            errno: dbError.errno || null,
            detail: dbError.sqlMessage || dbError.detail || null,
        });
    }
    throw new common_1.InternalServerErrorException(fallbackMessage);
}
//# sourceMappingURL=debug-error.util.js.map