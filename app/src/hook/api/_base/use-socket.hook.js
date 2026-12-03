import { useEffect, useCallback } from "react";
import { AppState } from "react-native";
import { socket, connectSocket, disconnectSocket } from "./socket.js";
import { useAuth } from "../../../context/AuthContext.jsx";

export function useSocket() {
    const { isAuthenticated } = useAuth();

    const connect = useCallback(async () => {
        if (!isAuthenticated) return;
        await connectSocket();
    }, [isAuthenticated]);

    const disconnect = useCallback(() => {
        disconnectSocket();
    }, []);

    useEffect(() => {
        if (!isAuthenticated) {
            disconnectSocket();
            return;
        }

        connectSocket();

        const subscription = AppState.addEventListener("change", (nextState) => {
            if (nextState === "active") {
                connectSocket();
            } else if (nextState === "background") {
                disconnectSocket();
            }
        });

        return () => {
            subscription.remove();
            disconnectSocket();
        };
    }, [isAuthenticated]);

    return { socket, connect, disconnect };
}