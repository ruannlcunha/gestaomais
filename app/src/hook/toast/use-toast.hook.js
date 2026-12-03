import { useCallback } from "react";
import { extrairMensagemErro, useToastContext } from "../../ui/components/toast/toast-context.component";

export function useToast() {
  const { showToast, hideToast } = useToastContext();

  const toastError = useCallback(
    (error, fallbackMessage) => {
      const statusCode = error?.response?.status ?? error?.status ?? null;
      const message = extrairMensagemErro(error, fallbackMessage);
      showToast({
        message,
        type: "error",
        statusCode,
        duration: 5000,
      });
    },
    [showToast]
  );

  const toastSuccess = useCallback(
    (message, duration) => {
      showToast({ message, type: "success", duration });
    },
    [showToast]
  );

  const toastWarning = useCallback(
    (message, duration) => {
      showToast({ message, type: "warning", duration });
    },
    [showToast]
  );

  const toastInfo = useCallback(
    (message, duration) => {
      showToast({ message, type: "info", duration });
    },
    [showToast]
  );

  return {
    toastError,
    toastSuccess,
    toastWarning,
    toastInfo,
    hideToast,
  };
}