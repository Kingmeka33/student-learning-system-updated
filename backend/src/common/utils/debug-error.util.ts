import { BadRequestException, HttpException, InternalServerErrorException } from '@nestjs/common';

type DatabaseError = {
  message?: string;
  code?: string;
  errno?: number;
  sqlMessage?: string;
  detail?: string;
};

export function throwDebuggableError(error: unknown, fallbackMessage: string): never {
  console.error(fallbackMessage, error);

  if (error instanceof HttpException) {
    throw error;
  }

  const dbError = error as DatabaseError;

  if (process.env.NODE_ENV === 'development') {
    throw new BadRequestException({
      message: dbError.message || fallbackMessage,
      code: dbError.code || null,
      errno: dbError.errno || null,
      detail: dbError.sqlMessage || dbError.detail || null,
    });
  }

  throw new InternalServerErrorException(fallbackMessage);
}
