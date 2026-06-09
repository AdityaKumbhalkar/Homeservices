import { Request, Response, NextFunction } from 'express';

export const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);

  const status = err instanceof Error && 'statusCode' in err ? (err as any).statusCode : 500;
  const message = err instanceof Error ? err.message : 'Internal server error';

  res.status(status as number).json({
    message,
    error: process.env.NODE_ENV === 'production' ? undefined : err,
  });
};
