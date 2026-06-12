import React, { useEffect, useRef } from 'react';
import { View, Text, Animated } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/FontAwesome';
import Home from './Home';
import Product from './Products';
import ProductDetails from './ProductDetails';
import Inventory from './Inventory';
import UserProfile from './UserProfile';

const Tab = createBottomTabNavigator();

const AnimatedIcon = ({ name, focused }) => {
  const animatedValue = useRef(new Animated.Value(1)).current; // Initial scale value is 1

  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: focused ? 1.5 : 1, // Scale to 1.5 when focused, back to 1 when not
      friction: 3, // Controls the smoothness of the animation
      useNativeDriver: true,
    }).start();
  }, [focused]);

  return (
    <Animated.View style={{ transform: [{ scale: animatedValue }] }}>
      <Icon name={name} size={20} color={focused ? '#4CAF50' : '#748c94'} />
    </Animated.View>
  );
};

const DashboardTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          position: 'absolute',
          backgroundColor: '#ffffff',
          borderTopWidth: 0, // Removes any border or shadow
          height: 60, // Simplified height
        },
        tabBarIcon: ({ focused }) => {
          let iconName;
          let label;

          if (route.name === 'Home') {
            iconName = 'home';
            label = 'Home';
          } else if (route.name === 'Product') {
            iconName = 'th-list';
            label = 'Products';
          } else if (route.name === 'UserProfile') {
            iconName = 'user';
            label = 'User';
          } else if (route.name === 'Inventory') {
            iconName = 'archive';
            label = 'Inventory';
          }

          return (
            <View style={{ alignItems: 'center', justifyContent: 'center' }}>
              <AnimatedIcon name={iconName} focused={focused} />
              <Text style={{ color: focused ? '#009343' : '#009343', fontSize: 12 }}>{label}</Text>
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home" component={Home} />
      <Tab.Screen name="Product" component={Product} />
      <Tab.Screen name="Inventory" component={Inventory} />
      <Tab.Screen name="UserProfile" component={UserProfile} />
    </Tab.Navigator>
  );
};

export default DashboardTabs;
