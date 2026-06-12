import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  View,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ActivityIndicator,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";
import CustomAlert from "./CustomAlert";
import Theme from "../../assets/css/Theme";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertTitle, setAlertTitle] = useState("");
  const [alertMessage, setAlertMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigation = useNavigation();
  const sessionTimeout = useRef(null);

  // =========================
  // CHECK SESSION
  // =========================
  useEffect(() => {
    checkSession();

    return () => {
      clearSessionTimeout();
    };
  }, []);

  const checkSession = async () => {
    try {
      const userId = await AsyncStorage.getItem("UserID");

      if (userId) {
        startSessionTimeout();
        navigation.replace("CustomBottomTabs");
      }
    } catch (error) {
      console.log("Session Error:", error);
    }
  };

  // =========================
  // LOGIN API
  // =========================
  const handleSignIn = async () => {
    if (!email || !password) {
      setAlertTitle("Validation");
      setAlertMessage("Please enter email and password.");
      setAlertVisible(true);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        "https://managementsystem.concentics.in/api/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password: password.trim(),
          }),
        }
      );

      const jsonResponse = await response.json();

      console.log("LOGIN RESPONSE =>", jsonResponse);

      if (response.ok && jsonResponse.status === 200) {
        const user = jsonResponse.user;
        const assign_details = jsonResponse.assign_details;
        const employeeDetails = jsonResponse.employee_details;

        // =========================
        // STORE USER DATA
        // =========================
        await AsyncStorage.setItem(
          "UserID",
          String(user?.id || "")
        );
        await AsyncStorage.setItem(
          "UserRegId",
          String(user?.ragisternum || "")
        );


        await AsyncStorage.setItem(
          "UserRole",
          String(user?.role || "")
        );

        await AsyncStorage.setItem(
          "UserRoleId",
          String(user?.roleid || "")
        );

        await AsyncStorage.setItem(
          "UserName",
          String(user?.name || "")
        );

        await AsyncStorage.setItem(
          "UserState",
          String(employeeDetails?.state || "")
        );

        await AsyncStorage.setItem(
          "EmployeeData",
          JSON.stringify(employeeDetails || {})
        );
        await AsyncStorage.setItem(
          "sellerId",
          JSON.stringify(employeeDetails?.assignid || {})
        );
        await AsyncStorage.setItem(
          "sellerRole",
          JSON.stringify(assign_details?.roleid || {})
        );
        await AsyncStorage.setItem(
          "authId",
          String(employeeDetails?.userId || "")
        );

        console.log("UserID =>", user?.id);
        console.log("UserRegID =>", user?.ragisternum);
        console.log("UserRole =>", user?.role);

        console.log("UserRoleId =>", user?.roleid);

        console.log("UserState =>", employeeDetails?.state);
        
        console.log("sellerId =>", employeeDetails?.assignid);
        console.log("Seller Role =>", assign_details?.roleid);
        console.log("Auth Id =>", employeeDetails?.userId);
        setAlertTitle("Success");
        setAlertMessage(jsonResponse.message || "Login successful!");
        setAlertVisible(true);

        startSessionTimeout();

        setTimeout(() => {
          setAlertVisible(false);
          navigation.replace("Home");
        }, 2000);
      } else {
        setAlertTitle("Error");
        setAlertMessage(
          jsonResponse.message || "Incorrect email or password."
        );
        setAlertVisible(true);
      }
    } catch (error) {
      console.log("Login Error:", error);

      setAlertTitle("Error");
      setAlertMessage("Something went wrong. Please try again later.");
      setAlertVisible(true);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // SESSION TIMEOUT
  // =========================
  const startSessionTimeout = () => {
    clearSessionTimeout();

    sessionTimeout.current = setTimeout(() => {
      handleLogout();
    }, 30 * 60 * 1000); // 30 Minutes
  };

  const clearSessionTimeout = () => {
    if (sessionTimeout.current) {
      clearTimeout(sessionTimeout.current);
      sessionTimeout.current = null;
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("UserID");
      await AsyncStorage.removeItem("UserRole");
      await AsyncStorage.removeItem("UserRoleId");
      await AsyncStorage.removeItem("UserName");
      await AsyncStorage.removeItem("UserEmail");
      await AsyncStorage.removeItem("EmployeeData");

      clearSessionTimeout();

      navigation.replace("SignIn");
    } catch (error) {
      console.log("Logout Error:", error);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <StatusBar backgroundColor={"#009343"} />

      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={{ backgroundColor: "white", flex: 1 }}>
          {/* =========================
              LOGO SECTION
          ========================= */}
          <View style={styles.topContainer}>
            <View style={styles.circle}>
              <View style={styles.logo}>
                <Image
                  source={require("../../assets/img/logo/whiteLogo.png")}
                  style={styles.logoImage}
                  resizeMode="contain"
                />
              </View>
            </View>
          </View>

          {/* =========================
              FORM SECTION
          ========================= */}
          <View style={styles.container}>
            <Text style={styles.heading}>Sign In</Text>

            <View style={styles.formContainer}>
              {/* EMAIL */}
              <TextInput
                placeholder="Email"
                placeholderTextColor="#828282"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />

              {/* PASSWORD */}
              <View style={styles.passwordContainer}>
                <TextInput
                  placeholder="Password"
                  placeholderTextColor="#828282"
                  style={styles.input}
                  secureTextEntry={!showPassword}
                  value={password}
                  onChangeText={setPassword}
                  autoCapitalize="none"
                />

                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  <Icon
                    name={
                      showPassword ? "visibility" : "visibility-off"
                    }
                    size={24}
                    color={Theme.colors.primary}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* SIGN IN BUTTON */}
            <TouchableOpacity
              style={styles.btn}
              onPress={handleSignIn}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.btnText}>Sign In</Text>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* ALERT */}
        <CustomAlert
          visible={alertVisible}
          onClose={() => setAlertVisible(false)}
          title={alertTitle}
          message={alertMessage}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 20,
    marginTop: 30,
  },

  topContainer: {
    justifyContent: "center",
    alignItems: "center",
  },

  circle: {
    justifyContent: "center",
    alignItems: "center",
    height: 300,
    width: 500,
    backgroundColor: Theme.colors.primary,
    borderBottomLeftRadius: 400,
    borderBottomRightRadius: 400,
  },

  logo: {
    justifyContent: "center",
    alignItems: "center",
  },

  logoImage: {
    width: 140,
    height: 140,
  },

  heading: {
    textAlign: "center",
    fontSize: 30,
    fontWeight: "600",
    color: Theme.colors.primary,
  },

  formContainer: {
    marginTop: 20,
  },

  input: {
    flex: 1,
    borderColor: Theme.colors.primary,
    borderWidth: 1,
    backgroundColor: "white",
    paddingStart: 15,
    paddingRight: 50,
    fontSize: 16,
    borderRadius: 7,
    color: "#000",
    marginTop: 20,
    height: 55,
  },

  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  eyeIcon: {
    position: "absolute",
    right: 15,
    top: 35,
  },

  btn: {
    justifyContent: "center",
    alignItems: "center",
    padding: 15,
    backgroundColor: Theme.colors.primary,
    borderRadius: 5,
    marginTop: 35,
    height: 55,
  },

  btnText: {
    fontSize: 16,
    color: "white",
    textAlign: "center",
    fontWeight: "600",
  },
});

export default SignIn;