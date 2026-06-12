import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { Text, TouchableOpacity, View, Image, StyleSheet, StatusBar } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Home from './Componants/Home';
import Product from './Componants/Products';
import SignIn from './Componants/SignIn';
import AddToCart from './Componants/AddToCart';
import ProductDetails from './Componants/ProductDetails';
import FormDetails from './Componants/FormDetails';
import TabsNavigation from './Componants/TabsNavigation';
import Links from './Componants/Links';
import OrderConfirm from './Componants/OrderConfirm';
import OrderCancel from './Componants/OrderCancel';
import OrderHistory from './Componants/OrderHistory';
import OrderDetail from './Componants/OrderDetail';
import GetOrderDetails from './Componants/GetOrderDetails';
import OrderDetail from './src/screens/components/OrderDetail';

import GetOrderDetails from './src/screens/components/GetOrderDetails';
import HierarchyScreen from './src/screens/components/HierarchyScreen';
const Stack = createNativeStackNavigator();

function App() {
  const [cartRowCount, setCartRowCount] = useState(0);


  const fetchCartRowCount = async () => {
    try {
      const cartData = await AsyncStorage.getItem('cartItems');
      const items = cartData ? JSON.parse(cartData) : [];
      const rowCount = items.length;
      setCartRowCount(rowCount);
      //console.log('Number of Products in Cart:', rowCount);
    } catch (error) {
      console.error('Error fetching cart row count:', error);
    }
  };
  useEffect(() => {
    const intervalId = setInterval(() => {
      fetchCartRowCount();
    }, 1000); 
    return () => clearInterval(intervalId);
  }, []);

  return (
    <NavigationContainer>
      <StatusBar backgroundColor={"#2E77F8"} />
      <Stack.Navigator
        initialRouteName="SignIn"
        screenOptions={({ navigation }) => ({
          headerTintColor: '#009343',
          headerRight: () => (
            <View style={{ flexDirection: 'row', marginRight: 10 }}>
              <TouchableOpacity
                onPress={() => navigation.navigate('AddToCart')}
                style={styles.cartButton}
              >
                <Image
                  source={require('./src/resources/cart.png')}
                  style={styles.successImage}
                />
                {cartRowCount > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{cartRowCount}</Text>
                  </View>
                )}
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => navigation.navigate('UserProfile')}
                style={styles.userButton}
              >
                <Image source={require('./src/resources/user.png')} style={styles.user} />
              </TouchableOpacity>
            </View>
          ),
        })}
      >
        <Stack.Screen name='HierarchyScreen' component={HierarchyScreen} options={{title:'Hierarchy'}}/>
        <Stack.Screen name="SignIn" component={SignIn} options={{ headerShown: false }} />
        <Stack.Screen name="TabsNavigation" component={TabsNavigation} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={Home} options={{ title: 'Home', headerShown: false }}  />
        <Stack.Screen name="ProductDetails" component={ProductDetails} options={{ title: 'Product Detail' }} />
        <Stack.Screen name="Products" component={Product} options={{ title: 'Product List' }} />
        <Stack.Screen name="AddToCart" component={AddToCart} options={{ title: 'Your Cart' }} />
        <Stack.Screen name="Links" component={Links} options={{ title: 'Home' }} />
        <Stack.Screen name="FormDetails" component={FormDetails} options={{ title: 'Checkout' }} />
        <Stack.Screen name="OrderConfirm" component={OrderConfirm} options={{ title: 'Order Confirmed' }} />
        <Stack.Screen name="OrderCancel" component={OrderCancel} options={{ title: 'Order Cancel' }} />
        <Stack.Screen name="OrderHistory" component={OrderHistory} options={{ title: 'Order History' }} />
        <Stack.Screen name="OrderDetail" component={OrderDetail} options={{ title: 'Order Detail' }} />
        <Stack.Screen name='GetOrderDetails' component={GetOrderDetails} options={{title:'Order Detail'}} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  successImage: {
    width: 22,
    height: 27,
    borderRadius: 5,
  },
  user: {
    width: 25,
    height: 27,
    borderRadius: 5,
  },
  cartButton: {
    paddingVertical: 5,
    paddingHorizontal: 7,
    backgroundColor: '#d1e2ff',
    borderRadius: 5,
    marginRight: 10,
  },
  userButton: {
    paddingVertical: 5,
    paddingHorizontal: 7,
    backgroundColor: '#d1e2ff',
    borderRadius: 5,
    marginLeft: 5,
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#009343',
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default App;
