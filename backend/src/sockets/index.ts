import { Server as HttpServer } from 'http';
import { Server, Socket } from 'socket.io';

let io: Server;

export const initSocketServer = (server: HttpServer) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || '*',
      methods: ['GET', 'POST'],
    },
  });

  io.on('connection', (socket: Socket) => {
    socket.on('join', (room: string) => {
      socket.join(room);
    });

    socket.on('leave', (room: string) => {
      socket.leave(room);
    });
  });
};

export const notifyBookingUpdate = (bookingId: string, payload: unknown) => {
  if (!io) return;
  io.to(`booking_${bookingId}`).emit('booking.updated', payload);
};

export const notifyProvider = (providerId: string, payload: unknown) => {
  if (!io) return;
  io.to(`provider_${providerId}`).emit('provider.updated', payload);
};
