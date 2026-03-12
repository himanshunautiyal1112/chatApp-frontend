import { useState } from "react";

export default function Home({ socket, setRoom }: any) {

  const [roomInput, setRoomInput] = useState("");

  const createRoom = () => {
    socket.send(JSON.stringify({
      type: "create_room"
    }));
  };

  const joinRoom = () => {
    socket.send(JSON.stringify({
      type: "join_room",
      roomId: roomInput
    }));
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-900 text-white">

      <div className="bg-gray-800 p-10 rounded-xl w-96">

        <h1 className="text-2xl font-bold mb-6">WebSocket Chat</h1>

        <button
          onClick={createRoom}
          className="w-full bg-blue-600 p-2 rounded mb-4"
        >
          Create Room
        </button>

        <input
          value={roomInput}
          onChange={(e) => setRoomInput(e.target.value)}
          placeholder="Enter Room ID"
          className="w-full p-2 text-black mb-2 rounded"
        />

        <button
          onClick={joinRoom}
          className="w-full bg-green-600 p-2 rounded"
        >
          Join Room
        </button>

      </div>
    </div>
  );
}