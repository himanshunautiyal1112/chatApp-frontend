import { useEffect, useState } from "react";
import Home from "./Home";
import ChatRoom from "./ChatRoom";

export default function App() {

  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [roomId, setRoomId] = useState<string | null>(null);

  useEffect(() => {

    const ws = new WebSocket("ws://localhost:8080");

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      if (data.type === "room_created") {
        setRoomId(data.roomId);
      }

      if (data.type === "joined") {
        setRoomId(data.roomId);
      }
    };

    setSocket(ws);

  }, []);

  if (!socket) return null;

  if (!roomId) {
    return <Home socket={socket} setRoom={setRoomId} />;
  }

  return <ChatRoom socket={socket} roomId={roomId} />;
}