// src/socketService.js
import { io } from "socket.io-client";

let socket = null;

export const initSocket = (serverUrl, userId) => {
  if (!socket) {
    socket = io(serverUrl, {
      query: { userId },
      withCredentials: true,
      transports: ["websocket"], // force websocket (avoid polling 400 error)
    });
  }
  return socket;
};

export const getSocket = () => {
  if (!socket) throw new Error("Socket not initialized");
  return socket;
};

export const closeSocket = () => {
  if (socket) {
    socket.close();
    socket = null;
  }
};
