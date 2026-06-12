import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';

// Screens
import SignIn from './src/screens/components/SignIn';
import Home from './src/screens/components/Home';
import Inventory from './src/screens/components/Inventory';
import Product from './src/screens/components/Products';
import ProductDetails from './src/screens/components/ProductDetails';
import OrderHistory from './src/screens/components/OrderHistory';
import ProfileScreen from './src/screens/components/UserProfile'; // ✅ Used in Tab & Stack
import AddToCart from './src/screens/components/AddToCart';
import Checkout from './src/screens/components/FormDetails';
import OrderCancel from './src/screens/components/OrderCancel';
import OrderConfirm from './src/screens/components/OrderConfirm';
import OrderDetail from './src/screens/components/OrderDetail';
import GetOrderDetails from './src/screens/components/GetOrderDetails';
import HierarchyScreen from './src/screens/components/HierarchyScreen';
// Unused/Commented Screens
// import UserProfile from './src/screens/components/signInNew';
// import AddToCart from './src/screens/components/AddToCart';
// import FormDetails from './src/screens/components/FormDetails';
// import OrderConfirm from './src/screens/components/OrderConfirm';
// import OrderCancel from './src/screens/components/OrderCancel';

// import UsageDashboard from './src/screens/components/UsageDashboard';
// import LineChart from './src/screens/components/LineChart';
// import YouTubePlayer from './src/screens/youtubescreen';
// import Links from './src/screens/components/Links';

import Theme from './src/assets/css/Theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// ✅ Bottom Tab Navigation
const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#009343',
        tabBarInactiveTintColor: 'gray',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Product') {
            iconName = focused ? 'pricetag' : 'pricetag-outline';
          } else if (route.name === 'Inventory') {
            iconName = focused ? 'cube' : 'cube-outline';
          } else if (route.name === "Order's") {
          iconName = focused ? 'receipt' : 'receipt-outline'; // ✅ NEW ICON
        }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Product" component={Product} />
      <Tab.Screen name="Inventory" component={Inventory} />
      <Tab.Screen name="Order's" component={OrderHistory} />
    </Tab.Navigator>
  );
};

// ✅ Main Stack Navigation
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SignIn"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="SignIn" component={SignIn} />
        <Stack.Screen name="CustomBottomTabs" component={BottomTabs} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Product" component={Product} />
        <Stack.Screen name="Inventory" component={Inventory} />
        <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
        <Stack.Screen name="ProductDetails" component={ProductDetails} />
        <Stack.Screen name="OrderHistory" component={OrderHistory} />
        <Stack.Screen name="AddToCart" component={AddToCart} />
        <Stack.Screen name="Checkout" component={Checkout} />
        <Stack.Screen name="OrderCancel" component={OrderCancel}/>
        <Stack.Screen name="OrderConfirm" component={OrderConfirm} />
        <Stack.Screen name="OrderDetail" component={OrderDetail} />
        <Stack.Screen name="GetOrderDetails" component={GetOrderDetails} />
        <Stack.Screen name='HierarchyScreen' component={HierarchyScreen} />
        {/* <Stack.Screen name="Product" component={Product} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
