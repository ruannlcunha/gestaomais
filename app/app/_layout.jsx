import { Stack } from "expo-router"
import { AuthProvider } from "../src/context/AuthContext";
import { ToastProvider } from "../src/ui/components/toast/toast-context.component";
import { LoadingProvider } from "../src/ui/components/loading-overlay/loading-context";

export const unstable_settings = {
    anchor: 'start',
};

export default function RootLayout() {

    return (
        <LoadingProvider>
            <ToastProvider>
                <AuthProvider>
                    <Stack>
                        <Stack.Screen
                            name="start"
                            options={{ headerShown: false }}
                        />

                        <Stack.Screen
                            name="user"
                            options={{ headerShown: false }}
                        />

                        <Stack.Screen
                            name="adm"
                            options={{ headerShown: false }}
                        />

                        <Stack.Screen
                            name="users/create"
                            options={{ headerShown: false }}
                        />

                        <Stack.Screen
                            name="users/[userId]/change"
                            options={{ headerShown: false }}
                        />

                        <Stack.Screen
                            name="users/[userId]/password"
                            options={{ headerShown: false }}
                        />

                        <Stack.Screen
                            name="classes/[classId]"
                            options={{ headerShown: false }}
                        />

                        <Stack.Screen
                            name="classes/create"
                            options={{ headerShown: false }}
                        />

                        <Stack.Screen
                            name="classes/[classId]/change"
                            options={{ headerShown: false }}
                        />

                        <Stack.Screen
                            name="users/[userId]"
                            options={{ headerShown: false }}
                        />

                        <Stack.Screen
                            name="payments/[paymentId]"
                            options={{ headerShown: false }}
                        />

                    </Stack>
                </AuthProvider>
            </ToastProvider>
        </LoadingProvider>
    )
} 