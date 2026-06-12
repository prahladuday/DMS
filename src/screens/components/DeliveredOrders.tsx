import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";

const DeliveredOrders = () => {

  const navigation = useNavigation();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderHistory();
  }, []);

  const fetchOrderHistory = async () => {
    try {

      setLoading(true);

      // GET USER REGISTER ID
      const ragisternum = await AsyncStorage.getItem("UserRegId");

      console.log("User Register ID:", ragisternum);

      // NEW API
      const url = `https://managementsystem.concentics.in/api/get_orderlist?userid=${ragisternum}`;

      console.log("API URL:", url);

      // FETCH API
      const response = await fetch(url);

      // JSON RESPONSE
      const data = await response.json();

      console.log("Delivered Orders Response:", data);

      // CHECK RESPONSE
      if (
        data.Status === "Success" &&
        Array.isArray(data["order List"])
      ) {

        // FILTER DELIVERED ORDERS
        const filteredOrders = data["order List"].filter((item) =>
          item.orderstatus?.includes("delivered")
        );

        console.log("Delivered Orders:", filteredOrders);

        setOrders(filteredOrders);

      } else {
        setOrders([]);
      }

    } catch (error) {

      console.error("Error fetching order history:", error);

    } finally {

      setLoading(false);
    }
  };

  const handleOrderPress = (order) => {
    navigation.navigate("OrderDetail", { order });
  };

  const renderOrder = ({ item }) => (

    <TouchableOpacity onPress={() => handleOrderPress(item)}>

      <View style={styles.orderCard}>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
          }}
        >
          <Text style={styles.orderId}>
            Order Id: VML/{item.order_id}
          </Text>

          <Text style={[styles.orderStatus, styles.delivered]}>
            Order Delivered
          </Text>
        </View>

        <View
          style={{
            borderTopColor: "#c7c6c6",
            borderTopWidth: 0.2,
            marginTop: 10,
          }}
        >
          <View
            style={{
              paddingVertical: 5,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text>Order Date</Text>

            <Text>
              {new Date(item.created_at).toLocaleDateString()}
            </Text>
          </View>

          <View
            style={{
              paddingVertical: 5,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text>Grand Total</Text>

            <Text>
              ₹ {item.totalorderprice} /-
            </Text>
          </View>

          <View
            style={{
              borderTopColor: "#c7c6c6",
              borderTopWidth: 0.2,
              marginTop: 10,
            }}
          >
            <Text
              style={{
                textAlign: "right",
                marginTop: 5,
              }}
            >
              Click For More Details
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>

      {loading ? (

        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color="#4CAF50" />

          <Text style={styles.loadingText}>
            Loading Orders...
          </Text>
        </View>

      ) : orders.length === 0 ? (

        <View>
          <Text style={styles.noOrders}>
            No delivered orders found.
          </Text>
        </View>

      ) : (

        <FlatList
          data={orders}
          keyExtractor={(item, index) =>
            index.toString()
          }
          renderItem={renderOrder}
          contentContainerStyle={styles.orderList}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F6F6",
    padding: 10,
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#555",
  },

  noOrders: {
    textAlign: "center",
    marginTop: 20,
    fontSize: 16,
    color: "#555",
  },

  orderList: {
    paddingBottom: 20,
  },

  orderCard: {
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
    elevation: 3,
  },

  orderId: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },

  orderStatus: {
    fontSize: 12,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    color: "#FFF",
  },

  delivered: {
    backgroundColor: "#4CAF50",
  },

  totalPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    textAlign: "right",
    marginTop: 10,
  },
});

export default DeliveredOrders;