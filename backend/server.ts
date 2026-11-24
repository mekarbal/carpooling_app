import "dotenv/config";
import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import "./types/express";
const connectDB = require("./config/db");
const socketHandler = require("./sockets/socketHandler");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const detectLanguage = require("./middleware/detectLanguage");
const authRoutes = require("./routes/authRoutes");
const tripRoutes = require("./routes/tripRoutes");
const bookingRoutes = require("./routes/bookingRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const messageRoutes = require("./routes/messageRoutes");

process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION 💥 Arrêt du serveur...", err);
  process.exit(1);
});

connectDB();

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use(detectLanguage);

app.use("/api/auth", authRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/messages", messageRoutes);
app.get("/", (req, res) => res.send("API Covoiturage en ligne"));

app.use(notFound);
app.use(errorHandler);

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL },
});

app.set("io", io);
socketHandler(io);

const PORT = Number(process.env.PORT) || 5000;

const listener = server.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`),
);

process.on("unhandledRejection", (err) => {
  console.error("UNHANDLED REJECTION 💥 Arrêt du serveur...", err);
  listener.close(() => process.exit(1));
});
