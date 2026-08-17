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

  //getting data from frontend
  socket.on("message", (data) => {
    console.log("message from frontend=", data);
    //join room
    socket.join(data.room);
    //send to frontend
    socket.emit("recieve");
  });
});

io.on("disconnect", (socket) => {
  console.log("User disconnected ", socket.id);
});

export default server;
