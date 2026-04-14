import { Server } from "socket.io";
import type { Server as HttpServer } from "http";

let io: Server;

export const initSocket = (httpServer: HttpServer, clientUrl: string) => {
    io = new Server(httpServer, {
        cors: {
            origin: clientUrl,
        }
    });
    return io;
};

export const getIo = () => {
    if (!io) {
        throw new Error("Socket.io not initialized. Call initSocket first.");
    }
    return io;
};
