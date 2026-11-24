import jwt from "jsonwebtoken";
import type { Server, Socket } from "socket.io";
import "../types/socket";
const Message = require("../models/Message");
const MESSAGES = require("../constants/messages");
const SOCKET_EVENTS = require("../constants/socketEvents");
const { translate, SUPPORTED_LANGS, DEFAULT_LANG } = require("../utils/i18n");

module.exports = function socketHandler(io: Server) {
  io.use((socket: Socket, next) => {
    const requestedLang = socket.handshake.auth?.lang;

    socket.lang = SUPPORTED_LANGS.includes(requestedLang)
      ? requestedLang
      : DEFAULT_LANG;

    const token = socket.handshake.auth?.token;

    if (!token)
      return next(
        new Error(translate(MESSAGES.AUTH.MISSING_TOKEN, socket.lang)),
      );

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
        id: string;
      };

      socket.userId = decoded.id;
      next();
    } catch (err) {
      next(new Error(translate(MESSAGES.AUTH.INVALID_TOKEN, socket.lang)));
    }
  });

  io.on("connection", (socket: Socket) => {
    console.log(`Utilisateur connecté : ${socket.userId}`);

    socket.join(socket.userId!);

    socket.on(
      SOCKET_EVENTS.SEND_MESSAGE,
      async ({
        tripId,
        recipientId,
        content,
      }: {
        tripId: string;
        recipientId: string;
        content: string;
      }) => {
        try {
          const message = await Message.create({
            trip: tripId,
            sender: socket.userId,
            recipient: recipientId,
            content,
          });

          io.to(recipientId).emit(SOCKET_EVENTS.NEW_MESSAGE, message);
          socket.emit(SOCKET_EVENTS.MESSAGE_SENT, message);
        } catch (err: any) {
          socket.emit(SOCKET_EVENTS.MESSAGE_ERROR, { message: err.message });
        }
      },
    );

    socket.on("disconnect", () => {
      console.log(`Utilisateur déconnecté : ${socket.userId}`);
    });
  });
};
