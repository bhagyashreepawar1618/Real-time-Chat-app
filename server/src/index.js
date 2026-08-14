import app from "./app.js";
import "dotenv/config";

app.listen(8000 || process.env.PORT, () => {
  console.log("server is listening to port =", process.env.PORT);
});
