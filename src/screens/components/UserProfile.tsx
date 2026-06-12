import React, { useEffect, useState, useRef } from 'react';
import { View, Text, SafeAreaView, ScrollView, Image, TouchableOpacity, Alert, StyleSheet, Animated, Easing } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import CustomBottomTabs from './CustomBottomTabs';
import CustomHeader from './CustomHeader';
import API from '../Auth/API';

const ProfileScreen = () => {
  const [userDetails, setUserDetails] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const rotateAnimation = useRef(new Animated.Value(0)).current;
  const dropdownHeight = useRef(new Animated.Value(0)).current;
  const imgUrl = "https://applubricant.newkabir.com/image/";
  const navigation = useNavigation();

  const handleLogout = async () => {
    Alert.alert(
      'Confirm Logout',
      'Are you sure you want to log out?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await AsyncStorage.removeItem('UserID');
            Alert.alert('Logged out', 'You have successfully logged out.');
            navigation.reset({
              index: 0,
              routes: [{ name: 'SignIn' }],
            });
          },
        },
      ],
      { cancelable: true }
    );
  };

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const userId = await AsyncStorage.getItem("UserID");
        if (userId) {
          const getUserProfileDetails = API.getDisributer;
          const response = await fetch(getUserProfileDetails);
          const jsonResponse = await response.json();
          if (jsonResponse && jsonResponse["Aboutsection List"]) {
            const userList = jsonResponse["Aboutsection List"];
            const matchedUser = userList.find(user => user.id === parseInt(userId));
            if (matchedUser) {
              setUserDetails(matchedUser);
            } else {
              Alert.alert("User not found", "No matching account found for the logged-in user ID.");
            }
          } else {
            Alert.alert("Unexpected Response", "The API response format is not recognized.");
          }
        }
      } catch (error) {
        Alert.alert("Error", "Failed to fetch user details. Please try again later.");
      }
    };

    fetchUserDetails();
  }, []);

  const toggleDetails = () => {
    setShowDetails(!showDetails);
    Animated.timing(dropdownHeight, {
      toValue: showDetails ? 0 : 150, // Adjust 150 to your desired dropdown height
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: false,
    }).start();

    Animated.timing(rotateAnimation, {
      toValue: showDetails ? 0 : 1,
      duration: 300,
      easing: Easing.ease,
      useNativeDriver: true,
    }).start();
  };

  const rotation = rotateAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <>
    <CustomHeader title="Profile" cartRowCount={3} />
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* User Info Section */}
        <View style={styles.userInfoSection}>
        {/* <Image
                        source={{ uri: imgUrl + userDetails.file }
                        }
                        style={styles.avatar}
                      /> */}
                {/* <Text>{userDetails.roleid}</Text> */}
          <Image source={require('../../assets/img/resources/avatar.jpg')} style={styles.avatar} />
          <Text style={styles.userName}>{userDetails?.username || "John Doe"}</Text>
          <Text style={styles.userEmail}>{userDetails?.email || "johndoe@example.com"}</Text>
        </View>

        {/* Profile Options */}
        <View style={styles.profileOptions}>
          <TouchableOpacity style={styles.optionItem} onPress={toggleDetails}>
            <Animated.View style={{ transform: [{ rotate: rotation }] }}>
              <FontAwesome name="chevron-down" size={15} color="green" />
            </Animated.View>
            <Text style={styles.optionText}>Account Details</Text>
          </TouchableOpacity>

          {/* Dropdown for Account Details */}
          <Animated.View style={[styles.accountDetails, { height: dropdownHeight }]}>
            {userDetails && (
              <View style={{marginVertical:5,}}>
                <Text style={styles.detailText}>Name: {userDetails.username}</Text>
                <Text style={styles.detailText}>Contact No: {userDetails.contactno}</Text>
                <Text style={styles.detailText}>Address: {userDetails.address}</Text>
                <Text style={styles.detailText}>City: {userDetails.city}</Text>
                <Text style={styles.detailText}>State: {userDetails.state}</Text>
                <Text style={styles.detailText}>Account Type: {userDetails.accounttype}</Text>
              </View>
            )}
          </Animated.View>

          {/* Additional Profile Options */}
          <TouchableOpacity style={styles.optionItem} onPress={() =>navigation.navigate('OrderHistory')}>
            <FontAwesome name="chevron-right" size={15} color="green" />
            <Text style={styles.optionText}>Orders History</Text>
          </TouchableOpacity>
          {/* <TouchableOpacity style={styles.optionItem}>
            <FontAwesome name="chevron-right" size={15} color="green" />
            <Text style={styles.optionText}>Wishlist</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionItem}>
            <FontAwesome name="chevron-right" size={15} color="green" />
            <Text style={styles.optionText}>Settings</Text>
          </TouchableOpacity> */}

          {/* Logout Option */}
          <TouchableOpacity style={styles.optionItem} onPress={handleLogout}>
            <FontAwesome name="sign-out" size={15} color="red" />
            <Text style={styles.optionText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
    {/* <CustomBottomTabs /> */}
    </>
    
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    padding: 10,
  },
  userInfoSection: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 20,
    borderRadius: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    color:'#009343',
  },
  userEmail: {
    fontSize: 14,
    color: 'gray',
  },
  profileOptions: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 20,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f1f1',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 10,
  },
  accountDetails: {
    overflow: 'hidden',
  },
  detailText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
    paddingLeft: 10,
    borderBottomWidth: .8,
    borderBottomColor: '#f1f1f1',
    paddingBottom:5,
  },
});

export default ProfileScreen;
