import { useEffect, useMemo, useState } from "react";
import { io } from "socket.io-client";
function App() {
  const [message, setMessage] = useState("");
  const [socketID, setSocketid] = useState("");
  const [room, setRoom] = useState("");
  const [room_name, setRoomName] = useState("");

  const socket = useMemo(() => {
    return io("http://localhost:8000");
  }, []);

  useEffect(() => {
    socket.on("connect", () => {
      console.log("user connected =", socket.id);
      setSocketid(socket.id);
    });

    socket.on("recieve", (data) => {
      console.log(data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    //emit value
    socket.emit("message", { message, room });
  };
  return (
    <>
      <h1>Socket Id : `{socketID}`</h1>

      <form>
        <input
          type="text"
          placeholder="Enter room name = "
          value={room_name}
          onChange={(e) => {
            setRoomName(e.target.value);
          }}
        />
      </form>
      <form onSubmit={handleSubmit}>
        <input
          className="bg-green-300"
          type="text"
          onChange={(e) => {
            setMessage(e.target.value);
          }}
        ></input>

        <input
          className="bg-green-300"
          type="text"
          onChange={(e) => {
            setRoom(e.target.value);
          }}
        ></input>

        <h1>there msg = </h1>
        <button type="submit" className="bg-purple-300">
          Submit
        </button>
      </form>
    </>
  );
}

export default App;
