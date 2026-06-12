import React, { useEffect, useState } from "react";
import {
  Text,
  View,
  StyleSheet,
  FlatList,
  Image,
  ActivityIndicator,
} from "react-native";

import { useRoute } from "@react-navigation/native";

import CustomHeader from "./CustomHeader";

const OrderDetail = () => {

 const route = useRoute();

console.log("Route Params:", route.params);

const { order } = route.params;

console.log("Order Data:", order);

  const [productDetails, setProductDetails] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrderDetails();
  }, []);

  const loadOrderDetails = async () => {
    try {

      setLoading(true);

      // GET PRODUCT DETAILS DIRECTLY FROM API RESPONSE
      if (
        order.product_details &&
        Array.isArray(order.product_details)
      ) {

        setProductDetails(order.product_details);

      } else {

        setProductDetails([]);
      }

    } catch (error) {

      console.log("Error:", error);

    } finally {

      setLoading(false);
    }
  };

  const renderProductCard = ({ item }) => (

    <View style={styles.productCard}>

      <Image
        source={
          item.image &&
          item.image !== "null" &&
          item.image !== ""
            ? { uri: item.image }
            : require("../../assets/img/resources/product1.png")
        }
        style={styles.image}
      />

      <Text style={styles.productText}>
        Name: {item.productname}
      </Text>

      <Text style={styles.productText}>
        Category: {item.category}
      </Text>

      <Text style={styles.productText}>
        Quantity: {item.ordered_qty} {item.qtymasurment}
      </Text>

      <Text style={styles.productText}>
        Bulk: {item.productbulk}
      </Text>

      <Text style={styles.productText}>
        Weight: {item.weightnum} {item.weihgtclass}
      </Text>

      <Text style={styles.productText}>
        Price: ₹{item.price}
      </Text>

      <Text style={styles.productText}>
        Total Amount: ₹{item.totalPrice}
      </Text>

    </View>
  );

  return (
    <>
      <CustomHeader title="Order Details" />

      <View style={styles.container}>

        {/* ORDER DETAILS CARD */}
        <View style={styles.card}>

          <View style={[styles.row]}>

            <Text style={styles.cardTitle}>
              Order Details
            </Text>

            <Text
              style={[
                styles.value,
                styles.abs,
                styles.orderStatus,
              ]}
            >
              {
                order.orderstatus?.includes("delivered")
                  ? "Order Delivered"
                  : "Order Pending"
              }
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Order ID :
            </Text>

            <Text style={styles.value}>
              VML/{order.order_id}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Date :
            </Text>

            <Text style={styles.value}>
              {new Date(order.created_at).toLocaleDateString()}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Customer :
            </Text>

            <Text style={styles.value}>
              {order.user_details?.username || "N/A"}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Farm Name :
            </Text>

            <Text style={styles.value}>
              {order.user_details?.framname || "N/A"}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Contact No. :
            </Text>

            <Text style={styles.value}>
              {order.user_details?.contactno || "N/A"}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Address :
            </Text>

            <Text style={styles.value}>
              {order.user_details?.address || "N/A"}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Total Order Amount :
            </Text>

            <Text style={styles.value}>
              ₹ {order.totalorderprice}
            </Text>
          </View>

        </View>

        {/* PRODUCT DETAILS */}
        <Text style={styles.cardTitle}>
          Product Details
        </Text>

        {loading ? (

          <ActivityIndicator
            size="large"
            color="#0000ff"
          />

        ) : (

          <FlatList
            data={productDetails}
            renderItem={renderProductCard}
            keyExtractor={(item, index) =>
              index.toString()
            }
            numColumns={2}
            columnWrapperStyle={styles.columnWrapper}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 16,
    paddingTop: 20,
    backgroundColor: "#F6F6F6",
  },

  abs: {
    position: "absolute",
    top: -25,
    right: 10,
  },

  orderStatus: {
    fontSize: 12,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    color: "white",
    backgroundColor: "#4CAF50",
  },

  card: {
    backgroundColor: "#FFF",
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },

  label: {
    fontSize: 14,
    color: "#333",
    fontWeight: "600",
    flex: 1,
  },

  value: {
    fontSize: 14,
    color: "#555",
    flex: 1,
    textAlign: "right",
  },

  columnWrapper: {
    justifyContent: "space-between",
  },

  productCard: {
    backgroundColor: "#FFF",
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    width: "48%",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
  },

  productText: {
    fontSize: 14,
    color: "#333",
    marginBottom: 4,
  },

  image: {
    width: "100%",
    height: 100,
    borderRadius: 6,
    marginBottom: 10,
    resizeMode: "cover",
  },
});

export default OrderDetail;