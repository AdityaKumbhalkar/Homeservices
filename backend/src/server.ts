import http from 'http';
import app from './app';
import { connectDatabase } from './config/db';
import { logger } from './config/logger';
import { initSocketServer } from './sockets';
import { PORT } from './config';

const server = http.createServer(app);

connectDatabase()
  .then(() => {
    initSocketServer(server);
    server.listen(PORT, () => {
      logger.info(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    logger.error('Failed to connect to database', error);
    process.exit(1);
  });
