import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ImageBackground,
  Switch,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Theme from "../../assets/css/Theme";
// import Layout from "../../components/Layout"; 
// import Layout from "../components/Layout";
import Layout from "../components/Layout";

const Settings = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <Layout title="Settings">
      <ImageBackground
        source={Theme.images.background}
        resizeMode="cover"
        style={styles.background}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.pageTitle}>Settings</Text>

          {/* Account Section */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Account</Text>
            <SettingItem icon="account-edit" label="Edit Profile" />
            <SettingItem icon="history" label="Check History" />
            <SettingItem icon="lock-reset" label="Forgot Password" />
            <SettingItem icon="shield-lock-outline" label="Set Permissions" />
            <SettingItem icon="logout" label="Logout" />
          </View>

          {/* Preferences Section */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Preferences</Text>
            <SettingItem
              icon="theme-light-dark"
              label="Dark Mode"
              isToggle
              value={isDarkMode}
              onToggle={() => setIsDarkMode(!isDarkMode)}
            />
            <SettingItem
              icon="bell-outline"
              label="Notifications"
              isToggle
              value={notificationsEnabled}
              onToggle={() => setNotificationsEnabled(!notificationsEnabled)}
            />
            <SettingItem icon="palette" label="Change Theme Color" />
            <SettingItem icon="cog-outline" label="Advanced Settings" />
          </View>

          {/* Support Section */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Support</Text>
            <SettingItem icon="help-circle-outline" label="Help & Support" />
            <SettingItem icon="shield-check-outline" label="Privacy Policy" />
          </View>
        </ScrollView>
      </ImageBackground>
    </Layout>
  );
};

// Reusable Setting Item Component
const SettingItem = ({ icon, label, isToggle = false, value, onToggle }) => (
  <View style={styles.optionRow}>
    <Icon name={icon} size={22} color={Theme.colors.white} />
    <Text style={styles.optionText}>{label}</Text>
    {isToggle ? (
      <Switch
        value={value}
        onValueChange={onToggle}
        thumbColor={value ? "white" : "white"}
        trackColor={{
          false: Theme.colors.lightWhite,
          true: Theme.colors.primary,
        }}
      />
    ) : (
      <Icon name="chevron-right" size={22} color="#999" />
    )}
  </View>
);

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    paddingBottom: 30,
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  pageTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: Theme.colors.white,
    marginBottom: 10,
  },
  sectionContainer: {
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: Theme.colors.white,
    marginBottom: 10,
  },
  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Theme.colors.cardbg,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.15)",
    shadowColor: Theme.colors.shadow,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  optionText: {
    flex: 1,
    fontSize: Theme.fonts.size.label,
    marginLeft: 10,
    color: Theme.colors.white,
    fontWeight: Theme.fonts.weight.regular,
  },
});

export default Settings;
