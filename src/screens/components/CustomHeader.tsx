import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useNavigation, useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CustomHeader = ({ title = 'App Title' }) => {
  const navigation = useNavigation();
  const route = useRoute();
  const [cartRowCount, setCartRowCount] = useState(0);

  // Automatically fetch cart count every second
  useEffect(() => {
    const intervalId = setInterval(() => {
      fetchCartRowCount();
    }, 1000); // fetch every 1 sec

    return () => clearInterval(intervalId); // cleanup
  }, []);

  const fetchCartRowCount = async () => {
    try {
      const cartData = await AsyncStorage.getItem('cartItems');
      const items = cartData ? JSON.parse(cartData) : [];
      setCartRowCount(items.length);
    } catch (error) {
      console.error('Error fetching cart row count:', error);
    }
  };

  const showBack = route.name !== 'Home'; // hide back button and cart on Home

  return (
    <View style={styles.header}>
      {/* Back button */}
      {showBack && (
        <TouchableOpacity
          style={styles.leftButton}
          onPress={() => navigation.goBack()}
        >
          <Image
            source={require('../../assets/img/resources/back.png')}
            style={styles.iconImageNew}
          />
        </TouchableOpacity>
      )}

      {/* Title */}
      <Text style={[styles.title, !showBack && { paddingLeft: 0 }]}>
        {title}
      </Text>

      {/* Right Icons */}
      <View style={styles.rightContainer}>
        {/* Cart */}
        <TouchableOpacity
          onPress={() => navigation.navigate('AddToCart')}
          style={styles.iconButton}
        >
          <Image
            source={require('../../assets/img/resources/cart.png')}
            style={styles.iconImage}
          />
          {cartRowCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartRowCount}</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* User */}
        <TouchableOpacity
          onPress={() => navigation.navigate('ProfileScreen')}
          style={styles.iconButton}
        >
          <Image
            source={require('../../assets/img/resources/user.png')}
            style={styles.iconImage}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({ header: { height: Platform.OS === 'ios' ? 100 : 70, backgroundColor: 'white', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 10, paddingTop: Platform.OS === 'ios' ? 40 : 20, borderBottomWidth: 1, borderBottomColor: '#ddd', }, leftButton: { width: 30, height: 30, padding: 5, borderRadius: 5, alignItems: 'center', justifyContent: 'center', backgroundColor: '#2E77F8', }, title: { flex: 1, textAlign: 'left', fontSize: 18, fontWeight: '500', color: '#009343', paddingLeft: 10, }, rightContainer: { flexDirection: 'row', }, iconButton: { marginLeft: 15, padding: 7, borderRadius: 5, backgroundColor: '#2E77F8', }, iconImage: { width: 20, height: 24, tintColor: '#fff', }, iconImageNew: { width: 10, height: 10, tintColor: '#fff', marginTop: 1, }, badge: { position: 'absolute', right: -6, top: -4, backgroundColor: 'red', borderRadius: 10, paddingHorizontal: 5, paddingVertical: 1, }, badgeText: { color: '#fff', fontSize: 10, fontWeight: 'bold', }, });
export default CustomHeader;
