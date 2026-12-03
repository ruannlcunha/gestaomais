import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  Animated,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const ToastContext = createContext(null);

const TOAST_VARIANTS = {
  success: {
    backgroundColor: "#157347",
    borderColor: "#75B798",
    badgeBg: "#0F5132",
    label: "Sucesso",
  },
  error: {
    backgroundColor: "#A51D24",
    borderColor: "#F5A3A7",
    badgeBg: "#6E1116",
    label: "Erro",
  },
  warning: {
    backgroundColor: "#9A5B00",
    borderColor: "#F7C978",
    badgeBg: "#663C00",
    label: "Atenção",
  },
  info: {
    backgroundColor: "#164E8A",
    borderColor: "#8EC0F5",
    badgeBg: "#0E345C",
    label: "Aviso",
  },
};

function fallbackPorStatus(status) {
  switch (status) {
    case 400:
      return "Dados inválidos. Verifique as informações informadas.";
    case 401:
      return "E-mail ou senha inválidos, ou sessão não autorizada (401).";
    case 403:
      return "Você não tem permissão para realizar esta ação (403).";
    case 404:
      return "Recurso não encontrado (404).";
    case 500:
      return "Erro interno no servidor (500). Tente novamente mais tarde.";
    default:
      return status
        ? `Não foi possível concluir a solicitação (HTTP ${status}).`
        : "Ocorreu um erro inesperado.";
  }
}

export function extrairMensagemErro(error, fallback) {
  const status = error?.response?.status ?? error?.status;
  const data = error?.response?.data ?? error?.data;

  if (typeof data === "string" && data.trim()) {
    return data.trim();
  }

  if (data && typeof data === "object") {
    const direta =
      data.message ||
      data.error ||
      data.msg ||
      data.detail ||
      data.mensagem;

    if (typeof direta === "string" && direta.trim()) {
      return direta.trim();
    }

    if (Array.isArray(data.errors) && data.errors.length > 0) {
      const msgs = data.errors
        .map((item) =>
          typeof item === "string" ? item : item?.message || item?.msg
        )
        .filter(Boolean);
      if (msgs.length > 0) {
        return msgs.join(" • ");
      }
    }
  }

  if (typeof error === "string" && error.trim()) {
    return error.trim();
  }

  if (
    typeof error?.message === "string" &&
    error.message.trim() &&
    !error.message.startsWith("Request failed with status code")
  ) {
    return error.message.trim();
  }

  return fallback || fallbackPorStatus(status);
}

export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timeoutRef = useRef(null);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(-24)).current;

  const hideToast = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: -24,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setToast(null);
    });
  }, [opacity, translateY]);

  const showToast = useCallback(
    ({ message, type = "info", duration = 4500, statusCode = null }) => {
      if (!message) return;

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      setToast({
        id: Date.now(),
        message: String(message),
        type,
        statusCode,
      });

      opacity.setValue(0);
      translateY.setValue(-24);

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.timing(translateY, {
          toValue: 0,
          duration: 220,
          useNativeDriver: true,
        }),
      ]).start();

      if (duration > 0) {
        timeoutRef.current = setTimeout(() => {
          hideToast();
        }, duration);
      }
    },
    [hideToast, opacity, translateY]
  );

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const variant = toast
    ? TOAST_VARIANTS[toast.type] || TOAST_VARIANTS.info
    : null;

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}

      {toast && variant && (
        <View pointerEvents="box-none" style={styles.overlay}>
          <Animated.View
            style={[
              styles.toastContainer,
              {
                backgroundColor: variant.backgroundColor,
                borderColor: variant.borderColor,
                opacity,
                transform: [{ translateY }],
              },
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.92}
              onPress={hideToast}
              style={styles.toastContent}
            >
              <View style={styles.headerRow}>
                <View
                  style={[styles.badge, { backgroundColor: variant.badgeBg }]}
                >
                  <Text style={styles.badgeText}>
                    {variant.label}
                    {toast.statusCode ? ` ${toast.statusCode}` : ""}
                  </Text>
                </View>
                <Text style={styles.closeText}>✕</Text>
              </View>

              <Text style={styles.toastMessage}>{toast.message}</Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      )}
    </ToastContext.Provider>
  );
}

export function useToastContext() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToastContext deve ser usado dentro de um ToastProvider.");
  }
  return context;
}

const topOffset =
  Platform.OS === "android" ? (StatusBar.currentHeight || 24) + 12 : 56;

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: topOffset,
    left: 16,
    right: 16,
    zIndex: 99999,
    alignItems: "center",
  },
  toastContainer: {
    width: "100%",
    maxWidth: 540,
    borderRadius: 12,
    borderWidth: 1.5,
    elevation: 10,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
  },
  toastContent: {
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 12,
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  closeText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    paddingHorizontal: 4,
  },
  toastMessage: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
    lineHeight: 21,
  },
});