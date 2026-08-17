import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <>
    <h1 className="bg-pink-200">Hello World..!!</h1>,
    <App />
  </>,
);
