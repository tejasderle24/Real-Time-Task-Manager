import { useEffect } from "react";
import { getSocket } from "../socket/socket";

export const useSocketEvents = (handlers = {}) => {
  useEffect(() => {
    const socket = getSocket();
    if (!socket) return;

    Object.entries(handlers).forEach(([event, handler]) => {
      socket.off(event);
      socket.on(event, handler);
    });

    return () => {
      Object.entries(handlers).forEach(([event, handler]) => {
        socket.off(event, handler);
      });
    };
  }, [handlers]);
};
