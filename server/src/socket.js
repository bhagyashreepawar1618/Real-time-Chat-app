import { Server } from "socket.io";
import { createServer } from "http";
import app from "./app.js";

const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

//circuit
io.on("connection", (socket) => {
  console.log("User connected"); //whenever connected in client side
  console.log("Id", socket.id);
});

export default server;
