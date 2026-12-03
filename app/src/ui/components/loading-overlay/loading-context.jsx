import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { ActivityIndicator, Modal, StyleSheet, View } from "react-native";

const LoadingContext = createContext(null);

// Permite que o interceptor do Axios controle o loading fora de componentes React
let externalSetLoading = null;

export function setExternalLoading(isLoading) {
  if (typeof externalSetLoading === "function") {
    externalSetLoading(isLoading);
  }
}

export function LoadingProvider({ children }) {
  const [pendingCount, setPendingCount] = useState(0);

  const showLoading = useCallback(() => {
    setPendingCount((prev) => prev + 1);
  }, []);

  const hideLoading = useCallback(() => {
    setPendingCount((prev) => Math.max(0, prev - 1));
  }, []);

  useEffect(() => {
    externalSetLoading = (active) => {
      if (active) {
        showLoading();
      } else {
        hideLoading();
      }
    };

    return () => {
      externalSetLoading = null;
    };
  }, [showLoading, hideLoading]);

  const visible = pendingCount > 0;

  return (
    <LoadingContext.Provider value={{ isLoading: visible, showLoading, hideLoading }}>
      {children}

      <Modal
        transparent
        animationType="fade"
        visible={visible}
        statusBarTranslucent
      >
        <View style={styles.backdrop}>
          <View style={styles.spinnerBox}>
            <ActivityIndicator size="large" color="#FFFFFF" />
          </View>
        </View>
      </Modal>
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  const context = useContext(LoadingContext);
  if (!context) {
    throw new Error("useLoading deve ser usado dentro de um LoadingProvider.");
  }
  return context;
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.55)",
    alignItems: "center",
    justifyContent: "center",
  },
  spinnerBox: {
    padding: 20,
    borderRadius: 12,
  },
});