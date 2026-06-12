import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  Image,
} from 'react-native';

import { useRoute } from '@react-navigation/native';

import CustomHeader from './CustomHeader';

const GetOrderDetails = () => {

  const route = useRoute();

  console.log("Route Params:", route.params);

  const { order } = route.params;

  console.log("Order Data:", order);

  const [productDetails, setProductDetails] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProductDetails();
  }, []);

  const fetchProductDetails = async () => {

    setLoading(true);

    try {

      // DIRECT PRODUCT DETAILS FROM API RESPONSE
      if (
        order?.product_details &&
        Array.isArray(order.product_details)
      ) {

        setProductDetails(order.product_details);

      } else {

        setProductDetails([]);
      }

    } catch (error) {

      console.error('Error fetching product details:', error);

    } finally {

      setLoading(false);
    }
  };

  // RENDER PRODUCT GRID
  const renderProductRows = () => {

    const rows = [];

    for (let i = 0; i < productDetails.length; i += 2) {

      const rowProducts = productDetails.slice(i, i + 2);

      rows.push(

        <View key={i} style={styles.columnWrapper}>

          {rowProducts.map((product, index) => {

            return (

              <View key={index} style={styles.productCard}>

                <Image
                  source={
                    product.image &&
                    product.image !== "null" &&
                    product.image !== ""
                      ? { uri: product.image }
                      : require("../../assets/img/resources/product1.png")
                  }
                  style={styles.image}
                />

                <Text style={styles.productText}>
                  Name: {product.productname}
                </Text>

                <Text style={styles.productText}>
                  Weight: {product.weightnum} {product.weihgtclass}
                </Text>

                <Text style={styles.productText}>
                  Category: {product.category}
                </Text>

                <Text style={styles.productText}>
                  Brand: {product.brand}
                </Text>

                <Text style={styles.productText}>
                  Ordered Qty: {product.ordered_qty}
                </Text>

                <Text style={styles.productText}>
                  Measurement: {product.qtymasurment}
                </Text>

                <Text style={styles.productText}>
                  Bulk: {product.productbulk}
                </Text>

                <Text style={styles.productText}>
                  Product Price: ₹{product.price}
                </Text>

                <Text style={styles.productText}>
                  Total: ₹{product.totalPrice}
                </Text>

                <Text style={styles.productText}>
                  Status: {product.orderstatus}
                </Text>

              </View>
            );
          })}
        </View>
      );
    }

    return rows;
  };

  return (
    <>
      <CustomHeader title="Order Details" />

      <ScrollView style={styles.container}>

        {/* ORDER SUMMARY CARD */}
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
              Order ID:
            </Text>

            <Text style={styles.value}>
              VML/{order.order_id}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Date:
            </Text>

            <Text style={styles.value}>
              {new Date(order.created_at).toLocaleDateString()}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Customer:
            </Text>

            <Text style={styles.value}>
              {order.user_details?.username || "N/A"}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Farm Name:
            </Text>

            <Text style={styles.value}>
              {order.user_details?.framname || "N/A"}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Contact No:
            </Text>

            <Text style={styles.value}>
              {order.user_details?.contactno || "N/A"}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Address:
            </Text>

            <Text style={styles.value}>
              {order.user_details?.address || "N/A"}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Grand Total:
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

          <View>
            {renderProductRows()}
          </View>
        )}

      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 16,
    paddingTop: 30,
    backgroundColor: '#F6F6F6',
  },

  abs: {
    position: 'absolute',
    top: -25,
    right: 10,
  },

  orderStatus: {
    fontSize: 12,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
    color: "white",
    backgroundColor: '#FFD403',
  },

  card: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
  },

  label: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },

  value: {
    fontSize: 14,
    color: '#555',
  },

  columnWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },

  productCard: {
    backgroundColor: '#FFF',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    width: '48%',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: {
      width: 0,
      height: 1,
    },
  },

  productText: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },

  image: {
    height: 100,
    width: '100%',
    borderRadius: 6,
    marginBottom: 10,
    resizeMode: 'cover',
  },
});

export default GetOrderDetails;