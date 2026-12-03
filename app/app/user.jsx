import { UserScreen } from "../src/ui/screens";
import { ProtectedRoute } from "./protected-route";

export default function UserScreenRouter() {
    return <ProtectedRoute><UserScreen /></ProtectedRoute>
}