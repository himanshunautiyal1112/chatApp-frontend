import { useState } from "react";

export default function ChatRoom({ socket, roomId }: any) {

  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState<string[]>([]);

  socket.onmessage = (event: any) => {
    const data = JSON.parse(event.data);

    if (data.type === "chat") {
      setMessages(prev => [...prev, data.text]);
    }
  };

  const sendMessage = () => {

    socket.send(JSON.stringify({
      type: "chat",
      roomId,
      text: msg
    }));

    setMsg("");
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-white">

      <div className="p-4 bg-gray-800">
        Room ID: {roomId}
      </div>

      <div className="flex-1 p-4 overflow-auto">
        {messages.map((m, i) => (
          <div key={i} className="mb-2 bg-gray-700 p-2 rounded">
            {m}
          </div>
        ))}
      </div>

      <div className="flex p-4 gap-2">
        <input
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          className="flex-1 p-2 text-black rounded"
        />

        <button
          onClick={sendMessage}
          className="bg-blue-600 px-4 rounded"
        >
          Send
        </button>
      </div>

    </div>
  );
}