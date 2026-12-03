import { useToast } from "../../toast/use-toast.hook";
import { useAuth } from "../../../context/AuthContext";

export function useLogin() {
  const { toastError } = useToast();
  const { authenticate } = useAuth();

  async function _login(email, password) {
    const response = await authenticate(email, password);
    return response;
  }

  async function login(email, password) {
    try {
      const response = await _login(email, password);
      return response;
    } catch (error) {
      toastError(error);
    }
  }

  return { login };
}