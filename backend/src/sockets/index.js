const { Server } = require("socket.io");
const { corsOptions } = require("../config/cors");
const { logger } = require("../utils/logger");

let io;

const initSocketServer = (httpServer) => {
  io = new Server(httpServer, {
    cors: corsOptions,
  });

  io.on("connection", (socket) => {
    logger.info(`Socket connected: ${socket.id}`);

    socket.on("workspace:join", ({ projectId }) => {
      if (projectId) {
        socket.join(`project:${projectId}`);
      }
    });

    socket.on("disconnect", () => {
      logger.info(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
};

const getIO = () => {
  if (!io) {
    throw new Error("Socket.IO is not initialized");
  }
  return io;
};

module.exports = { initSocketServer, getIO };
