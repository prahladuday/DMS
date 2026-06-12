import React, { useState, useEffect } from "react";
import { ScrollView, Text, View, StyleSheet, Image, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import AsyncStorage from '@react-native-async-storage/async-storage';

const UserProfile = () => {
  const [userDetails, setUserDetails] = useState(null);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const userId = await AsyncStorage.getItem("UserID");
        console.log("Retrieved UserID:", userId);
  
        if (userId) {
          const response = await fetch("https://applubricant.newkabir.com/api/get_disributer");
          const jsonResponse = await response.json();
          // console.log("Full API Response:", jsonResponse); // Logs the entire API response
  
          if (Array.isArray(jsonResponse)) {
            // Handle array response
            const matchedUser = jsonResponse.find(user => user.id == parseInt(userId));
            if (matchedUser) {
              setUserDetails(matchedUser);
            } else {
              console.log(`No user found with ID: ${userId}`);
              Alert.alert("User not found", `No account matches the logged-in user ID (${userId}).`);
            }
          } else if (typeof jsonResponse === 'object') {
            // Handle object response
            const matchedUser = jsonResponse.id == parseInt(userId) ? jsonResponse : null;
            if (matchedUser) {
              setUserDetails(matchedUser);
            } else {
              console.log(`No user found with ID: ${userId}`);
              Alert.alert("User not found", `No account matches the logged-in user ID (${userId}).`);
            }
          } else {
            console.error("Unexpected response format");
          }
        } else {
          console.log("UserID not found in AsyncStorage.");
        }
      } catch (error) {
        console.error("Error fetching user details:", error);
      }
    };
  
    fetchUserDetails();
  }, []);
  
  const handleLogout = () => {
    Alert.alert(
      "Confirm Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            await AsyncStorage.removeItem("UserID");
            console.log("Logged out successfully");
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* User Info Section */}
        <View style={styles.userInfoSection}>
          <Image source={require('../../assets/img/resources/avatar.jpg')} style={styles.avatar} />
          <Text style={styles.userName}>{userDetails?.username || "John Doe"}</Text>
          <Text style={styles.userEmail}>{userDetails?.email || "johndoe@example.com"}</Text>
        </View>

        {/* Profile Options */}
        <View style={styles.profileOptions}>
          <View style={styles.optionItem}>
            <FontAwesome name="chevron-right" size={15} color="green" />
            <Text style={styles.optionText}>Account Details</Text>
          </View>

          {/* Display Account Details Directly Below */}
          {userDetails && (
            <View style={styles.accountDetails}>
              <Text style={styles.detailText}>Name: {userDetails.username}</Text>
              <Text style={styles.detailText}>Contact No: {userDetails.contactno}</Text>
              <Text style={styles.detailText}>Address: {userDetails.address}</Text>
              <Text style={styles.detailText}>City: {userDetails.city}</Text>
              <Text style={styles.detailText}>State: {userDetails.state}</Text>
              <Text style={styles.detailText}>Account Type: {userDetails.accounttype}</Text>
            </View>
          )}

          {/* Additional Profile Options */}
          <TouchableOpacity style={styles.optionItem}>
            <FontAwesome name="chevron-right" size={15} color="green" />
            <Text style={styles.optionText}>My Orders</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionItem}>
            <FontAwesome name="chevron-right" size={15} color="green" />
            <Text style={styles.optionText}>Wishlist</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionItem}>
            <FontAwesome name="chevron-right" size={15} color="green" />
            <Text style={styles.optionText}>Settings</Text>
          </TouchableOpacity>

          {/* Logout Option */}
          <TouchableOpacity style={styles.optionItem} onPress={handleLogout}>
            <FontAwesome name="chevron-right" size={15} color="red" />
            <Text style={styles.optionText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    padding: 10,
  },
  userInfoSection: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#009343',
  },
  userEmail: {
    fontSize: 16,
    color: '#0057D9',
  },
  profileOptions: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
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
    marginLeft: 15,
    color: '#333',
  },
  accountDetails: {
    paddingVertical: 10,
    paddingLeft: 35,
    backgroundColor: '#f1f1f1',
    borderRadius: 5,
    marginTop: 5,
  },
  detailText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 5,
  },
});

export default UserProfile;
