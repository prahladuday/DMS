import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Feather from 'react-native-vector-icons/Feather';
import Theme from '../../assets/css/Theme';

interface HeaderProps {
  title?: string;
  onBack?: () => void;
  onNotification?: () => void;
  onProfile?: () => void;
}

const Header: React.FC<HeaderProps> = ({
  title = 'Dashboard',
  onBack,
  onNotification,
  onProfile,
}) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={onBack} style={styles.backButton}>
        <Ionicons name="chevron-back-outline" style={styles.iconBack} size={20} color="#666" />
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      <View style={styles.rightIcons}>
        <TouchableOpacity onPress={onNotification} style={styles.iconButton}>
          <Ionicons name="notifications-outline" style={styles.iconBack}  size={22} color="#666" />
        </TouchableOpacity>
        <TouchableOpacity onPress={onProfile} style={styles.iconButton}>
          <Ionicons name="person-outline" style={styles.iconBack}  size={22} color="#666" />
        </TouchableOpacity>
      </View>
    </View>
  );  
};

export default Header;

const styles = StyleSheet.create({
  header: {
    height: 56,
    paddingHorizontal: 16,
    backgroundColor: '#f9f9f9', // Light background
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0.5 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '500',
    color: '#444',
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    marginLeft: 20,
  },
  backButton: {
    marginLeft: 5,
  },
  iconBack:
  {
    backgroundColor:'rgba(13, 137, 200, 0.16)',
    padding:5,
    borderRadius:5,
    color:Theme.colors.primary,
  }
});
