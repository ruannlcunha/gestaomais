import { AdmScreen } from "../src/ui/screens";
import { ProtectedRoute } from "./protected-route";

export default function AdmScreenRouter() {
    return <ProtectedRoute><AdmScreen /></ProtectedRoute>
}