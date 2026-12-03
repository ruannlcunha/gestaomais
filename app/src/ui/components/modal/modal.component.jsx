import React from "react";
import { Modal as RNModal, View, Pressable, StyleSheet } from "react-native";
import { styles } from "./modal.style";

export function Modal({ children, isOpen, setIsOpen, onClose, preventClose }) {
  
  const handleClose = () => {
    if (!preventClose) {
      setIsOpen(false);
      if (onClose) onClose();
    }
  };

  return (
    <RNModal
      transparent={true}
      visible={isOpen}
      animationType="fade"
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        
        {!preventClose ? (
          <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />
        ) : (
          <View style={StyleSheet.absoluteFill} />
        )}

        {children}
        
      </View>
    </RNModal>
  );
}