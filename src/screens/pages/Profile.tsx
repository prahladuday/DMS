import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  ImageBackground,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import Theme from "../../assets/css/Theme";
// import Layout from "../../components/Layout";
import Layout from "../components/Layout";

const Profile = () => {
  return (
    <Layout title="Profile">
      <ImageBackground
        source={Theme.images.background}
        resizeMode="cover"
        style={styles.background}
      >
        <ScrollView contentContainerStyle={styles.container}>
          {/* Profile Header */}
          <View style={styles.profileHeader}>
            <Image
              source={require("../../assets/img/icons/user.png")}
              style={styles.profileImage}
            />
            <TouchableOpacity style={styles.editIcon}>
              <Icon name="pencil" size={18} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.profileName}>Ram Sharma</Text>
            <Text style={styles.profileEmail}>ramsharma@gmail.com</Text>
          </View>

          {/* General Settings */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>General Settings</Text>
            <TouchableOpacity style={styles.optionRow}>
              <Icon name="key" size={22} color={Theme.colors.white} />
              <Text style={styles.optionText}>Change Password</Text>
              <Icon name="chevron-right" size={22} color="#999" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionRow}>
              <Icon name="translate" size={22} color={Theme.colors.white} />
              <Text style={styles.optionText}>Language</Text>
              <Icon name="chevron-right" size={22} color="#999" />
            </TouchableOpacity>
          </View>

          {/* Information Section */}
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Information</Text>
            <TouchableOpacity style={styles.optionRow}>
              <Icon name="information-outline" size={22} color={Theme.colors.white} />
              <Text style={styles.optionText}>About App</Text>
              <Icon name="chevron-right" size={22} color="#999" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionRow}>
              <Icon name="file-document-outline" size={22} color={Theme.colors.white} />
              <Text style={styles.optionText}>Terms & Conditions</Text>
              <Icon name="chevron-right" size={22} color="#999" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionRow}>
              <Icon name="shield-check-outline" size={22} color={Theme.colors.white} />
              <Text style={styles.optionText}>Privacy Policy</Text>
              <Icon name="chevron-right" size={22} color="#999" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.optionRow}>
              <Icon name="share-variant" size={22} color={Theme.colors.white} />
              <Text style={styles.optionText}>Share This App</Text>
              <Icon name="chevron-right" size={22} color="#999" />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </ImageBackground>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 30,
    paddingHorizontal: 20,
    marginTop: 30,
  },
  background: {
    flex: 1,
    paddingTop: 0,
  },
  profileHeader: {
    alignItems: "center",
    backgroundColor: Theme.colors.cardbg,
    paddingVertical: 30,
    borderRadius: Theme.spacing.borderRadius,
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.2)",
    marginBottom: 20,
    paddingTop: 40,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#fff",
  },
  editIcon: {
    position: "absolute",
    top: 40,
    right: 135,
    backgroundColor: "#000",
    borderRadius: 15,
    padding: 5,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "bold",
    color: Theme.colors.white,
    marginTop: 10,
  },
  profileEmail: {
    fontSize: 14,
    color: Theme.colors.white,
    opacity: 0.8,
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

export default Profile;
