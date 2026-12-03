import { useToast } from "../../toast/use-toast.hook";
import { useAuth } from "../../../context/AuthContext";
import { useLoading } from "../../../ui/components/loading-overlay/loading-context";

export function useLogout() {
  const { toastError } = useToast();
  const { logout: clearAuthSession } = useAuth();
  const { showLoading, hideLoading } = useLoading();

  async function _logout() {
    showLoading();
    try {
      await clearAuthSession();
      return true;
    } finally {
      hideLoading();
    }
  }

  async function logout() {
    try {
      return await _logout();
    } catch (error) {
      toastError(error);
      return false;
    }
  }

  return { logout };
}