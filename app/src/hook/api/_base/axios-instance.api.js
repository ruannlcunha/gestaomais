import axios from "axios";
import { BASE_API_URL } from "../../../constants";
import { clearSession, getToken } from "../../../context/authStorage";
import { emitSessionExpired } from "../../../context/sessionEvents";
import { setExternalLoading } from "../../../ui/components/loading-overlay/loading-context";

export const axiosInstance = axios.create({
  baseURL: BASE_API_URL,
  timeout: 300000,
  headers: {
    "ngrok-skip-browser-warning": "true",
  },
});

axiosInstance.interceptors.request.use(
  async (config) => {
    if (config.showLoading) {
      config._loadingShown = true;
      setExternalLoading(true);
    }

    const token = await getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    if (error?.config?._loadingShown) {
      setExternalLoading(false);
    }
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    if (response?.config?._loadingShown) {
      setExternalLoading(false);
    }
    return response;
  },
  async (error) => {
    if (error?.config?._loadingShown) {
      setExternalLoading(false);
    }

    if (error.response?.status === 401) {
      await clearSession();
      emitSessionExpired();
    }
    return Promise.reject(error);
  }
);