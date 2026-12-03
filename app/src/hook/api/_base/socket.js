import { io } from "socket.io-client";
import { BASE_API_URL } from "../../../constants";
import { getToken } from "../../../context/authStorage";

export const socket = io(BASE_API_URL, {
    autoConnect: false,
    transports: ["websocket"],
    extraHeaders: {
        "ngrok-skip-browser-warning": "true",
    },
});

export async function connectSocket() {
    const token = await getToken();
    socket.auth = token ? { token } : {};

    if (!socket.connected) {
        socket.connect();
    }
}

export function disconnectSocket() {
    if (socket.connected) {
        socket.disconnect();
    }
}