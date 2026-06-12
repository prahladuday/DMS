import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Dimensions,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import LinearGradient from "react-native-linear-gradient";

import { useNavigation } from "@react-navigation/native";

import CustomHeader from "./CustomHeader";

const { width } = Dimensions.get("window");

const HierarchyScreen = () => {
  const navigation = useNavigation();

  const [hierarchyData, setHierarchyData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [expandedNodes, setExpandedNodes] = useState({});
  const [error, setError] = useState("");

  useEffect(() => {
    fetchHierarchy();
  }, []);

  const fetchHierarchy = async () => {
    try {
      const UserRegId = await AsyncStorage.getItem("UserRegId");

      console.log("UserID:", UserRegId);

      // FIXED URL
      const response = await fetch(
        `https://managementsystem.concentics.in/api/get_hierarchy/${UserRegId}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch hierarchy");
      }

      const result = await response.json();

      console.log("Hierarchy Data:", result);

      if (result.status) {
        setHierarchyData(result.data);

        // ROOT NODE OPEN
        setExpandedNodes({
          [result.data.id]: true,
        });
      } else {
        setError("No hierarchy data found");
      }
    } catch (err) {
      console.log("Error:", err);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (id) => {
    setExpandedNodes((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const getRoleName = (roleid) => {
    switch (roleid) {
      case "1":
        return "Admin";

      case "2":
        return "Manager";

      case "3":
        return "Team Leader";

      case "4":
        return "Distributor";

      case "5":
        return "Employee";

      case "8":
        return "Retailer";

      default:
        return "User";
    }
  };

  const handleInventoryNavigation = (node) => {
    navigation.navigate("Inventory", {
      hierarchyUser: {
        id: node.id,
        username: node.username,
        roleid: node.roleid,
        email: node.email,
        contact: node.contact,
        city: node.city,
        state: node.state,
        active: node.active,
      },
    });
  };

  const renderNode = (node, level = 0) => {
    const hasChildren =
      node.children && node.children.length > 0;

    const isExpanded = expandedNodes[node.id];

    return (
      <View key={node.id} style={styles.nodeWrapper}>
        {/* CONNECTOR */}
        {level !== 0 && (
          <>
            <View style={styles.verticalLine} />
            <View style={styles.horizontalLine} />
          </>
        )}

        {/* CARD */}
        <TouchableOpacity
          activeOpacity={0.95}
          onPress={() => handleInventoryNavigation(node)}
          style={[
            styles.cardContainer,
            {
              marginLeft: level * 25,
            },
          ]}
        >
          <LinearGradient
            colors={["#ffffff", "#f8fbff"]}
            style={styles.card}
          >
            {/* TOP ROW */}
            <View style={styles.topRow}>
              <View style={styles.profileSection}>
                <View style={styles.avatar}>
                  <Icon
                    name="account"
                    size={30}
                    color="#2E77F8"
                  />
                </View>

                <View style={{ marginLeft: 10 }}>
                  <Text style={styles.name}>
                    {node.username}
                  </Text>

                  <View style={styles.roleBadge}>
                    <Text style={styles.roleText}>
                      {getRoleName(node.roleid)}
                    </Text>
                  </View>
                </View>
              </View>

              {/* EXPAND BUTTON */}
              {hasChildren && (
                <TouchableOpacity
                  onPress={() => toggleExpand(node.id)}
                >
                  <Icon
                    name={
                      isExpanded
                        ? "chevron-down-circle"
                        : "chevron-right-circle"
                    }
                    size={30}
                    color="#2E77F8"
                  />
                </TouchableOpacity>
              )}
            </View>

            {/* DETAILS */}
            <View style={styles.infoContainer}>
              <View style={styles.infoRow}>
                <Icon
                  name="phone-outline"
                  size={16}
                  color="#666"
                />

                <Text style={styles.infoText}>
                  {node.contact}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Icon
                  name="email-outline"
                  size={16}
                  color="#666"
                />

                <Text style={styles.infoText}>
                  {node.email}
                </Text>
              </View>

              <View style={styles.infoRow}>
                <Icon
                  name="map-marker-outline"
                  size={16}
                  color="#666"
                />

                <Text style={styles.infoText}>
                  {node.city}, {node.state}
                </Text>
              </View>
            </View>

            {/* FOOTER */}
            <View style={styles.footer}>
              <View
                style={[
                  styles.statusBadge,
                  {
                    backgroundColor:
                      node.active === "Active"
                        ? "#E8FFF1"
                        : "#FFECEC",
                  },
                ]}
              >
                <View
                  style={[
                    styles.statusDot,
                    {
                      backgroundColor:
                        node.active === "Active"
                          ? "#00B140"
                          : "#FF3B30",
                    },
                  ]}
                />

                <Text
                  style={[
                    styles.statusText,
                    {
                      color:
                        node.active === "Active"
                          ? "#00A651"
                          : "#FF3B30",
                    },
                  ]}
                >
                  {node.active}
                </Text>
              </View>

              <Text style={styles.idText}>
                ID : {node.id}
              </Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>

        {/* CHILDREN */}
        {hasChildren && isExpanded && (
          <View style={styles.childrenWrapper}>
            {node.children.map((child) =>
              renderNode(child, level + 1)
            )}
          </View>
        )}
      </View>
    );
  };

  // LOADER
  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator
          size="large"
          color="#2E77F8"
        />
      </View>
    );
  }

  // ERROR
  if (error) {
    return (
      <SafeAreaView style={styles.centerContainer}>
        <Text style={styles.errorText}>
          {error}
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <>
      <CustomHeader
        title="Hierarchy"
        cartRowCount={0}
      />

      <SafeAreaView style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={
            styles.scrollContainer
          }
        >
          {/* HEADER */}
          <View style={styles.headingContainer}>
            <Text style={styles.heading}>
              Organization Hierarchy
            </Text>

            <Text style={styles.subHeading}>
              Parent Child Structure
            </Text>
          </View>

          {/* TREE */}
          {hierarchyData &&
            renderNode(hierarchyData)}
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

export default HierarchyScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F6FB",
  },

  scrollContainer: {
    paddingBottom: 100,
    paddingTop: 10,
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  headingContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1D3557",
  },

  subHeading: {
    fontSize: 14,
    color: "#777",
    marginTop: 4,
  },

  nodeWrapper: {
    position: "relative",
  },

  cardContainer: {
    marginBottom: 18,
    marginRight: 15,
  },

  card: {
    borderRadius: 18,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 6,
    borderWidth: 1,
    borderColor: "#EEF2F7",
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "#EAF2FF",
    justifyContent: "center",
    alignItems: "center",
  },

  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1A1A1A",
  },

  roleBadge: {
    marginTop: 6,
    backgroundColor: "#EAF2FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    alignSelf: "flex-start",
  },

  roleText: {
    color: "#2E77F8",
    fontSize: 12,
    fontWeight: "700",
  },

  infoContainer: {
    marginTop: 15,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    paddingTop: 12,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  infoText: {
    marginLeft: 8,
    color: "#555",
    fontSize: 13,
    flex: 1,
  },

  footer: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 10,
    marginRight: 6,
  },

  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },

  idText: {
    fontSize: 12,
    color: "#999",
    fontWeight: "600",
  },

  childrenWrapper: {
    marginLeft: 15,
  },

  verticalLine: {
    position: "absolute",
    left: 20,
    top: -10,
    width: 2,
    height: 30,
    backgroundColor: "#C9D7F2",
    zIndex: -1,
  },

  horizontalLine: {
    position: "absolute",
    left: 20,
    top: 20,
    width: 20,
    height: 2,
    backgroundColor: "#C9D7F2",
    zIndex: -1,
  },

  errorText: {
    color: "red",
    fontSize: 16,
    fontWeight: "600",
  },
});