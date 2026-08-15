import app from "./app.js";
import "dotenv/config";
import server from "./socket.js";

server.listen(8000 || process.env.PORT, () => {
  console.log("server is listening to port =", process.env.PORT);
});
