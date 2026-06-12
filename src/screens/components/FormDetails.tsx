import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
 Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';

import {
  useNavigation,
  useRoute,
} from '@react-navigation/native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { SafeAreaView } from 'react-native-safe-area-context';

import OrderCancel from './OrderCancel';
import OrderConfirm from './OrderConfirm';
import CustomHeader from './CustomHeader';
import API from '../Auth/API';

const Checkout = () => {

  const route = useRoute();

  const {
    productDetails,
    quantity,
  } = route.params || {};

  const [cartItems, setCartItems] = useState([]);
  const [isSingleProduct, setIsSingleProduct] =
    useState(false);

  const Navigation = useNavigation();

  console.log("Checkout Product => ", productDetails);

  // ============================================
  // GRAND TOTAL LOGIC
  // ============================================

  const grandTotal = isSingleProduct
    ? Number(productDetails?.totalAmount || 0)
    : cartItems.reduce(
        (total, item) =>
          total + Number(item.totalAmount || 0),
        0
      );

  // ============================================
  // FETCH CART ITEMS
  // ============================================

  useEffect(() => {

    if (!productDetails) {

      const fetchCartItems = async () => {

        try {

          const storedCartItems =
            await AsyncStorage.getItem(
              'cartItems'
            );

          if (storedCartItems) {

            setCartItems(
              JSON.parse(storedCartItems)
            );
          }

        } catch (error) {

          console.error(
            'Error fetching cart items:',
            error
          );
        }
      };

      fetchCartItems();

    } else {

      setIsSingleProduct(true);
    }

  }, [productDetails]);

  // ============================================
  // PLACE ORDER
  // ============================================

  const placeOrder = async () => {

    try {

      const userId =
        await AsyncStorage.getItem('UserID');
        const authId =
  await AsyncStorage.getItem(
    'authId'
  );
console.log("authId test = " + authId);
      const UserRegID =
        await AsyncStorage.getItem(
          'UserRegId'
        );

      // Get Seller Role
const sellerRoleRaw =
  await AsyncStorage.getItem(
    'sellerRole'
  );

const sellerRole = sellerRoleRaw
  ? JSON.parse(sellerRoleRaw)
  : '';

console.log(
  'Seller Role:',
  sellerRole
);

// Existing Seller ID Logic
const sellerIdRaw =
  await AsyncStorage.getItem(
    'sellerId'
  );

const sellerId = sellerIdRaw
  ? sellerIdRaw.replace(/"/g, '')
  : '';

console.log(
  'Original Seller ID:',
  sellerId
);

// If sellerRole = 7 then sellerid = 1
const role = Number(sellerRole || 0);
console.log("Test Seller Roll" + role);
const finalSellerId =
  role <= 7
    ? '1'
    : sellerId;

console.log('Seller Role:', role);
console.log(
  'Final Seller ID:',
  finalSellerId
);

      console.log(
        "UserRegID => ",
        UserRegID
      );

      // console.log(
      //   "Seller ID test => ",
      //   sellerId
      // );

      if (!userId) {

        Alert.alert(
          'Error',
          'User not logged in. Please log in again.'
        );

        Navigation.navigate(
          'OrderCancel',
          {
            message:
              'User not logged in.',
          }
        );

        return;
      }

      let pidArray = [];
      let productBulkArray = [];
      let orderStatusArray = [];
      let totalQtyArray = [];
      let qtyMeasurementArray = [];
      let priceArray = [];
      let totalPriceArray = [];
      let priceIdArray = [];
      let batchIdArray = [];

      // ============================================
      // SINGLE PRODUCT
      // ============================================

      if (isSingleProduct) {

        pidArray.push(
          productDetails.id
        );

        productBulkArray.push(
          quantity ||
            productDetails.quantity
        );

        orderStatusArray.push(
          'pending'
        );

        totalQtyArray.push(
          productDetails.totalQuantity
        );

        qtyMeasurementArray.push(
          productDetails.option
        );

        batchIdArray.push(
          productDetails.batchId
        );

        // ====================================
        // ONLY IF PRICE AVAILABLE
        // ====================================

        if (
          productDetails.productPrice !==
            undefined &&
          productDetails.productPrice !==
            null &&
          productDetails.productPrice !==
            ""
        ) {

          priceArray.push(
            productDetails.productPrice
          );

          totalPriceArray.push(
            productDetails.totalAmount
          );

          priceIdArray.push(
            productDetails.priceId
          );
        }

      } else {

        // ============================================
        // CART ITEMS
        // ============================================

        cartItems.forEach(item => {

          pidArray.push(item.id);

          productBulkArray.push(
            item.quantity
          );

          orderStatusArray.push(
            'pending'
          );

          totalQtyArray.push(
            item.totalQuantity
          );

          qtyMeasurementArray.push(
            item.option
          );

          batchIdArray.push(
            item.batchId
          );

          // ====================================
          // ONLY IF PRICE AVAILABLE
          // ====================================

          if (
            item.productPrice !==
              undefined &&
            item.productPrice !==
              null &&
            item.productPrice !== ""
          ) {

            priceArray.push(
              item.productPrice
            );

            totalPriceArray.push(
              item.totalAmount
            );

            priceIdArray.push(
              item.priceId
            );
          }

        });
      }

      // ============================================
      // FINAL PAYLOAD
      // ============================================

      const orderData = {

  userid: Number(UserRegID),

sellerid: finalSellerId,

  authid: authId,

  orderstatus:
    orderStatusArray.join(','),

  productbulk:
    productBulkArray.join(','),

  qtymasurment:
    qtyMeasurementArray.join(','),

  totalqty:
    totalQtyArray.join(','),

  pid:
    pidArray.join(','),

  batchId:
    batchIdArray.join(','),

  ...(priceArray.length > 0 && {

    price:
      priceArray.join(','),

    totalPrice:
      totalPriceArray.join(','),

    grandTotal:
      totalPriceArray.join(','),

    priceId:
      priceIdArray.join(','),
  }),
};

      // ============================================
      // CONSOLE PAYLOAD
      // ============================================

      console.log(
        '📦 FINAL ORDER PAYLOAD => ',
        JSON.stringify(
          orderData,
          null,
          2
        )
      );

      // ============================================
      // API CALL
      // ============================================

      const response = await fetch(
        'https://managementsystem.concentics.in/api/get_order',
        {
          method: 'POST',

          headers: {
            'Content-Type':
              'application/json',

            Accept:
              'application/json',
          },

          body: JSON.stringify(
            orderData
          ),
        }
      );

      const rawResponse =
        await response.text();

      console.log(
        '🔹 Raw API Response:',
        rawResponse
      );

      // ============================================
      // VALIDATE RESPONSE
      // ============================================

      if (
        !rawResponse
          .trim()
          .startsWith('{')
      ) {

        throw new Error(
          'Invalid API response.'
        );
      }

      const responseJson =
        JSON.parse(rawResponse);

      console.log(
        '✅ Parsed API Response:',
        responseJson
      );

      // ============================================
      // SUCCESS CHECK
      // ============================================

      if (!responseJson.success) {

        throw new Error(
          responseJson.message ||
            'Order processing failed.'
        );
      }

      // ============================================
      // SUCCESS NAVIGATION
      // ============================================

      Navigation.navigate(
        'OrderConfirm',
        {
          orderData,
        }
      );

      // ============================================
      // CLEAR CART
      // ============================================

      await AsyncStorage.removeItem(
        'cartItems'
      );

    } catch (error) {

      console.error(
        '❌ Order Error:',
        error.message
      );

      Navigation.navigate(
        'OrderCancel',
        {
          message:
            error.message ||
            'Something went wrong.',
        }
      );
    }
  };

  return (
    <>
      <CustomHeader title='Checkout' />

      <SafeAreaView
        style={{
          position: 'relative',
          flex: 1,
        }}
      >

        <ScrollView style={styles.container}>

          {/* ========================================= */}
          {/* SINGLE PRODUCT */}
          {/* ========================================= */}

          {isSingleProduct ? (

            <View style={styles.table}>

              <View style={styles.tableHeader}>

                <Text style={styles.tableHeaderText}>
                  Product
                </Text>

                <Text style={styles.tableHeaderText}>
                  Quantity
                </Text>

                <Text style={styles.tableHeaderText}>
                  Total
                </Text>

                <Text style={styles.tableHeaderText}>
                  Image
                </Text>

              </View>

              <View style={styles.tableRow}>

                <Text style={styles.tableCell}>
                  {productDetails.productName} /{" "}
                  {productDetails.grams}
                </Text>

                <Text style={styles.tableCell}>
                  {productDetails.totalQuantity}/
                  {productDetails.quantity}/
                  {productDetails.option}
                </Text>

                <View style={{ flex: 1 }}>

                  {productDetails.productPrice ? (

                    <Text
                      style={{
                        color: '#009343',
                        fontWeight: 'bold',
                        textAlign: 'center',
                      }}
                    >
                      ₹
                      {
                        productDetails.productPrice
                      }
                      {" × "}
                      {
                        productDetails.totalQuantity
                      }
                      {" = ₹"}
                      {
                        productDetails.totalAmount
                      }
                    </Text>

                  ) : (

                    <Text
                      style={{
                        color: 'red',
                        fontSize: 12,
                        textAlign: 'center',
                      }}
                    >
                      Product Not Available
                    </Text>

                  )}

                </View>

                {/* <Image
                  source={
                    productDetails.image &&
                    productDetails.image !==
                      "../../assets/img/resources/product1.png"
                      ? {
                          uri:
                            productDetails.image,
                        }
                      : require("../../assets/img/resources/product1.png")
                  }
                  style={styles.tableImage}
                /> */}
                <Image
                          source={
                            productDetails?.image_url
                              ? { uri: item.image_url }
                              : productDetails?.file
                              ? {
                                  uri: `https://managementsystem.concentics.in/${productDetails.file}`,
                                }
                              : require("../../assets/img/resources/product1.png")
                          }
                          style={styles.tableImage}
                        />

              </View>

            </View>

          ) : (

            <>
              {cartItems &&
              cartItems.length > 0 ? (

                <View style={styles.formSection}>

                  <View style={styles.table}>

                    <View
                      style={
                        styles.tableHeader
                      }
                    >

                      <Text
                        style={
                          styles.tableHeaderText
                        }
                      >
                        Product
                      </Text>

                      <Text
                        style={
                          styles.tableHeaderText
                        }
                      >
                        Quantity
                      </Text>

                      <Text
                        style={
                          styles.tableHeaderText
                        }
                      >
                        Price
                      </Text>

                      <Text
                        style={
                          styles.tableHeaderText
                        }
                      >
                        Image
                      </Text>

                    </View>

                    {cartItems.map(
                      (item, index) => (

                        <View
                          key={index}
                          style={
                            styles.tableRow
                          }
                        >

                          <Text
                            style={
                              styles.tableCell
                            }
                          >
                            {
                              item.productName
                            }
                          </Text>

                          <Text
                            style={
                              styles.tableCell
                            }
                          >
                            {item.quantity}/
                            {
                              item.totalQuantity
                            }
                            /
                            {item.option}
                          </Text>

                          <View
                            style={{
                              flex: 1,
                            }}
                          >

                            {item.productPrice ? (

                              <Text
                                style={{
                                  color:
                                    '#009343',
                                  fontWeight:
                                    'bold',
                                  textAlign:
                                    'center',
                                  fontSize: 12,
                                }}
                              >
                                ₹
                                {
                                  item.productPrice
                                }
                                {" × "}
                                {
                                  item.totalQuantity
                                }
                                {" = ₹"}
                                {
                                  item.totalAmount
                                }
                              </Text>

                            ) : (

                              <Text
                                style={{
                                  color:
                                    'red',
                                  fontSize: 11,
                                  textAlign:
                                    'center',
                                }}
                              >
                                Product Not
                                Available
                              </Text>

                            )}

                          </View>

                          <Image
                            source={
                              item.image &&
                              item.image !==
                                "../../assets/img/resources/product1.png"
                                ? {
                                    uri:
                                      item.image,
                                  }
                                : require("../../assets/img/resources/product1.png")
                            }
                            style={
                              styles.tableImage
                            }
                          />

                        </View>
                      )
                    )}

                  </View>

                </View>

              ) : (

                <Text
                  style={
                    styles.emptyCartText
                  }
                >
                  No products in the cart.
                </Text>

              )}
            </>
          )}

          <View
            style={{
              paddingVertical: 45,
            }}
          />

        </ScrollView>

        {/* ========================================= */}
        {/* FOOTER */}
        {/* ========================================= */}

        <View
          style={
            styles.checkoutContainer
          }
        >

          <View
            style={{
              flexDirection: 'row',
              justifyContent:
                'space-between',
              paddingHorizontal: 12,
              paddingVertical: 15,
            }}
          >

            <Text
              style={{
                color: '#009343',
                fontWeight: 'bold',
                fontSize: 16,
              }}
            >
              Grand Total :
            </Text>

            <Text
              style={{
                color: '#009343',
                fontWeight: 'bold',
                fontSize: 16,
              }}
            >
              ₹ {grandTotal} /-
            </Text>

          </View>

          <TouchableOpacity
            style={styles.btn1}
            onPress={placeOrder}
          >

            <Text style={styles.btnText1}>
              Place Order
            </Text>

          </TouchableOpacity>

        </View>

      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({

  container: {
    padding: 10,
    backgroundColor: '#F9F9F9',
  },

  table: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 7,
  },

  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#009343',
    padding: 10,
    borderRadius: 5,
  },

  tableHeaderText: {
    flex: 1,
    fontWeight: 'bold',
    textAlign: 'center',
    color: 'white',
  },

  tableRow: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    alignItems: 'center',
  },

  tableCell: {
    flex: 1,
    textAlign: 'center',
    color: 'black',
    fontSize: 12,
  },

  tableImage: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
  },

  formSection: {
    marginTop: 10,
    backgroundColor: 'white',
    borderRadius: 5,
    padding: 10,
  },

  btn1: {
    backgroundColor: '#009343',
    borderRadius: 5,
    padding: 10,
  },

  btnText1: {
    color: 'white',
    textAlign: 'center',
    fontWeight: 'bold',
  },

  emptyCartText: {
    textAlign: 'center',
    marginTop: 20,
  },

  checkoutContainer: {
    position: 'absolute',
    bottom: 5,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    padding: 5,
    borderTopWidth: 1,
    borderColor: '#ccc',
  },
});

export default Checkout;