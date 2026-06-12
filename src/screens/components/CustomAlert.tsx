import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
 
const CustomAlert = ({ visible, onClose, title, message }) => {
  const [translateY] = useState(new Animated.Value(-100)); // Start off-screen (above)
 
  useEffect(() => {
    if (visible) {
      translateY.setValue(-100); // Reset position to start above the screen
 
      Animated.timing(translateY, {
        toValue: 0, // Animate to the visible position
        duration: 300,
        useNativeDriver: true, // Use native driver for performance
      }).start(({ finished }) => {
        if (finished) {
          // Optionally close the modal after a delay
          setTimeout(onClose, 2000); // Auto close after 2 seconds (you can adjust this)
        }
      });
    }
  }, [visible]);
 
  const getBackgroundColor = () => {
    if (title.toLowerCase() === 'error') return 'rgba(234, 0, 30, 0.9)';
    if (title.toLowerCase() === 'success') return 'rgba(0, 128, 0, 0.9)';
    if (title.toLowerCase() === 'warning') return 'rgba(255, 165, 0, 0.9)';
    return 'rgba(255, 255, 255, 0.9)';
  };
 
  return (
    <Modal
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableOpacity style={styles.centeredView} onPress={onClose} activeOpacity={1}>
        <Animated.View style={[styles.modalView, {
          backgroundColor: getBackgroundColor(),
          transform: [{ translateY }] // Apply the animated transform
        }]}>
          <Text style={styles.modalMessage}>{message}</Text>
          <TouchableOpacity onPress={onClose}>
            <Icon name="close" size={24} color="white" />
          </TouchableOpacity>
        </Animated.View>
      </TouchableOpacity>
    </Modal>
  );
};
 
const styles = StyleSheet.create({
  centeredView: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 1000,
  },
  modalView: {
    marginHorizontal: 20,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    borderRadius: 7,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    margin: 40,
    width: '90%',
  },
  modalMessage: {
    fontSize: 16,
    color: '#FFF',
    flex: 1,
    marginRight: 10,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
 
export default CustomAlert;