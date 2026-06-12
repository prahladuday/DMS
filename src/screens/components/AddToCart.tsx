import React, { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  SafeAreaView,
  ScrollView,
  View,
  Image,
  TouchableOpacity,
  Alert,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import AsyncStorage from "@react-native-async-storage/async-storage";

import Icon from "react-native-vector-icons/FontAwesome";

import CustomHeader from "./CustomHeader";

const AddToCart = ({ route }) => {

  const [cartItems, setCartItems] = useState([]);

  const navigation = useNavigation();

  // =========================================
  // FETCH CART ITEMS
  // =========================================

  useEffect(() => {

    const fetchCartItems = async () => {

      try {

        const storedCart =
          await AsyncStorage.getItem(
            "cartItems"
          );

        if (storedCart) {

          setCartItems(
            JSON.parse(storedCart)
          );
        }

      } catch (error) {

        console.error(
          "Error fetching cart items:",
          error
        );
      }
    };

    fetchCartItems();

  }, []);

  // =========================================
  // UPDATE STORAGE
  // =========================================

  const updateCartStorage = async (
    updatedCart
  ) => {

    setCartItems(updatedCart);

    await AsyncStorage.setItem(
      "cartItems",
      JSON.stringify(updatedCart)
    );
  };

  // =========================================
  // DELETE ITEM
  // =========================================

  const deleteCartItem = async (
    indexToRemove
  ) => {

    Alert.alert(
      "Confirm Deletion",
      "Are you sure you want to remove this item from the cart?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Yes, Delete",

          onPress: async () => {

            try {

              const updatedCart =
                cartItems.filter(
                  (_, index) =>
                    index !== indexToRemove
                );

              updateCartStorage(
                updatedCart
              );

            } catch (error) {

              console.error(
                "Error deleting cart item:",
                error
              );
            }
          },
        },
      ]
    );
  };

  // =========================================
  // INCREMENT QUANTITY
  // =========================================

  const incrementQuantity = async (
    index
  ) => {

    let updatedCart = [...cartItems];

    updatedCart[index].quantity += 1;

    updatedCart[index].totalQuantity =
      updatedCart[index].quantity *
      updatedCart[index].bulkQty;

    // ONLY IF PRICE EXISTS
    if (
      updatedCart[index].productPrice
    ) {

      updatedCart[index].totalAmount =
        updatedCart[index].quantity *
        updatedCart[index].bulkQty *
        updatedCart[index].productPrice;
    }

    await updateCartStorage(
      updatedCart
    );
  };

  // =========================================
  // DECREMENT QUANTITY
  // =========================================

  const decrementQuantity = async (
    index
  ) => {

    let updatedCart = [...cartItems];

    if (
      updatedCart[index].quantity > 1
    ) {

      updatedCart[index].quantity -= 1;

      updatedCart[index].totalQuantity =
        updatedCart[index].quantity *
        updatedCart[index].bulkQty;

      // ONLY IF PRICE EXISTS
      if (
        updatedCart[index].productPrice
      ) {

        updatedCart[index].totalAmount =
          updatedCart[index].quantity *
          updatedCart[index].bulkQty *
          updatedCart[index].productPrice;
      }

      await updateCartStorage(
        updatedCart
      );

    } else {

      deleteCartItem(index);
    }
  };

  // =========================================
  // GRAND TOTAL
  // =========================================

  const grandTotal =
    cartItems.reduce(
      (total, item) =>
        total +
        (item.totalAmount || 0),
      0
    );

  return (
    <>
      <CustomHeader title="Your Cart" />

      <SafeAreaView
        style={styles.safeArea}
      >

        <ScrollView
          contentContainerStyle={
            styles.scrollView
          }
        >

          {cartItems.length === 0 ? (

            <View
              style={
                styles.centerWrapper
              }
            >
              <Image
                style={styles.error}
                source={require("../../assets/img/resources/404-Error.png")}
              />

              <Text style={styles.text}>
                No products found.
              </Text>
            </View>

          ) : (

            cartItems.map(
              (item, index) => (

                <View
                  key={index}
                  style={
                    styles.productCardTr
                  }
                >

                  <View
                    style={{
                      flexDirection: "row",
                      gap: 15,
                    }}
                  >

                    {/* IMAGE */}

                    <View>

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
                          styles.catproductImagetr
                        }
                      />

                      {/* QUANTITY */}

                      <View
                        style={
                          styles.quantityContainer
                        }
                      >

                        <TouchableOpacity
                          onPress={() =>
                            decrementQuantity(
                              index
                            )
                          }
                          style={
                            styles.quantityButton
                          }
                        >
                          <Icon
                            name="minus"
                            size={16}
                            color="white"
                          />
                        </TouchableOpacity>

                        <Text
                          style={
                            styles.quantityText
                          }
                        >
                          {item.quantity}
                        </Text>

                        <TouchableOpacity
                          onPress={() =>
                            incrementQuantity(
                              index
                            )
                          }
                          style={
                            styles.quantityButton
                          }
                        >
                          <Icon
                            name="plus"
                            size={16}
                            color="white"
                          />
                        </TouchableOpacity>

                      </View>
                    </View>

                    {/* PRODUCT DETAILS */}

                    <View
                      style={{ flex: 2 }}
                    >

                      <Text
                        style={
                          styles.ProductNameText
                        }
                      >
                        {item.productName}
                      </Text>

                      {/* ORDER TYPE */}

                      <View
                        style={{
                          backgroundColor:
                            item.option ===
                            "Bulk"
                              ? "#009343"
                              : "#4186FD",

                          paddingVertical: 5,

                          paddingHorizontal: 10,

                          marginVertical: 5,

                          marginTop: 10,

                          borderRadius: 5,

                          width:
                            item.option ===
                            "Bulk"
                              ? 230
                              : 140,
                        }}
                      >

                        <Text
                          style={{
                            color:
                              "white",
                          }}
                        >
                          <Icon
                            name="random"
                            size={16}
                            color="white"
                          />

                          {" "}
                          {item.option} Order

                          {item.option ===
                          "Bulk"
                            ? ` / ${item.bulkQty} Pcs Per / Box`
                            : ""}
                        </Text>

                      </View>

                      {/* GRAMS */}

                      <Text
                        style={[
                          styles.ProductQty,
                          styles.w50,
                        ]}
                      >
                        <Icon
                          name="tasks"
                          size={18}
                          color="#009343"
                        />

                        {" "}
                        {item.grams}
                      </Text>

                      {/* BATCH ID */}

                      <Text
                        style={[
                          styles.ProductQty,
                          styles.w50,
                        ]}
                      >
                        <Icon
                          name="tasks"
                          size={18}
                          color="#009343"
                        />

                        {" "}
                        Batch ID :
                        {" "}
                        {item.batchId}
                      </Text>

                      {/* PRICE ID */}

                      {item.priceId && (

                        <Text
                          style={[
                            styles.ProductQty,
                            styles.w50,
                          ]}
                        >
                          <Icon
                            name="tasks"
                            size={18}
                            color="#009343"
                          />

                          {" "}
                          Price ID :
                          {" "}
                          {item.priceId}
                        </Text>

                      )}

                      {/* PRICE */}

                      {item.productPrice ? (

                        <Text
                          style={
                            styles.ProductQty
                          }
                        >

                          <Icon
                            name="check-square-o"
                            size={18}
                            color="#009343"
                          />

                          {" "}
                          Price:
                          {" "}
                          ₹
                          {item.productPrice}

                          {" "}×{" "}

                          {item.totalQuantity}

                          {" "} = ₹{" "}

                          {item.totalAmount}
                          {" "} /-

                        </Text>

                      ) : (

                        <View
                          style={{
                            backgroundColor:
                              "#FCC6BB",

                            paddingVertical: 8,

                            paddingHorizontal: 10,

                            borderRadius: 5,

                            marginTop: 10,
                          }}
                        >

                          <Text
                            style={{
                              color:
                                "#C82909",

                              fontWeight:
                                "bold",

                              fontSize: 12,
                            }}
                          >
                            Note : This Product
                            Not Available
                            For This State
                          </Text>

                        </View>

                      )}

                    </View>

                    {/* DELETE */}

                    <TouchableOpacity
                      style={
                        styles.deleteIcon
                      }
                      onPress={() =>
                        deleteCartItem(
                          index
                        )
                      }
                    >

                      <Icon
                        name="trash"
                        size={18}
                        color="red"
                      />

                    </TouchableOpacity>

                  </View>

                </View>
              )
            )
          )}
        </ScrollView>

        {/* CHECKOUT */}

        <View
          style={
            styles.checkoutContainer
          }
        >

          <View
            style={{ width: "50%" }}
          >

            {cartItems.length > 0 && (

              <Text
                style={
                  styles.totalText
                }
              >
                Total ₹
                {grandTotal.toFixed(2)}
              </Text>

            )}

          </View>

          <TouchableOpacity
            style={styles.btn1}

            onPress={() =>
              navigation.navigate(
                "Checkout",
                {
                  products:
                    cartItems,

                  grandTotal:
                    grandTotal,

                  orderData:
                    cartItems.map(
                      (item) => ({

                        id: item.id,

                        productName:
                          item.productName,

                        image:
                          item.image,

                        grams:
                          item.grams,

                        quantity:
                          item.quantity,

                        option:
                          item.option,

                        bulkQty:
                          item.bulkQty,

                        totalQuantity:
                          item.totalQuantity,

                        batchId:
                          item.batchId,

                        ...(item.productPrice && {

                          productPrice:
                            item.productPrice,

                          totalAmount:
                            item.totalAmount,

                          priceId:
                            item.priceId,
                        }),
                      })
                    ),
                }
              )
            }
          >

            <Text
              style={
                styles.btnText1
              }
            >
              Checkout
            </Text>

            <Icon
              name="angle-right"
              style={
                styles.iconCheckout
              }
              size={30}
              color="white"
            />

          </TouchableOpacity>

        </View>

      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "white",
  },

  scrollView: {
    flexGrow: 1,
    paddingHorizontal: 10,
    paddingTop: 15,
    paddingBottom: 50,
  },

  iconCheckout: {
    paddingStart: 10,
    marginStart: 10,
  },

  btn1: {
    textAlign: "center",
    padding: 12,
    backgroundColor: "#4186FD",
    borderRadius: 5,
    width: "50%",
    flexDirection: "row",
    justifyContent: "center",
  },

  btnText1: {
    fontSize: 18,
    color: "white",
    textAlign: "center",
    fontWeight: "600",
    paddingTop: 3,
  },

  ProductNameText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#009343",
  },

  ProductQty: {
    fontSize: 16,
    fontWeight: "600",
    backgroundColor: "#e5e5e5",
    alignItems: "center",
    paddingVertical: 5,
    paddingHorizontal: 10,
    marginTop: 10,
    borderRadius: 2,
    borderColor: "#4186FD",
    borderWidth: 0.6,
  },

  w50: {
    width: "50%",
  },

  productCardTr: {
    padding: 15,
    backgroundColor: "#f9f9f9",
    borderWidth: 0.5,
    borderColor: "#d3cbcb",
    borderRadius: 5,
    marginBottom: 10,
    position: "relative",
  },

  catproductImagetr: {
    width: 100,
    height: 130,
    borderRadius: 10,
    resizeMode: "contain",
  },

  deleteIcon: {
    position: "absolute",
    top: -7,
    right: -5,
    backgroundColor: "#fc000049",
    paddingVertical: 7,
    paddingHorizontal: 8,
    borderRadius: 20,
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginTop: 10,
    paddingVertical: 7,
    paddingHorizontal: 5,
    backgroundColor: "#e5e5e5",
    borderRadius: 5,
    borderColor: "#898989",
    borderWidth: 0.5,
  },

  quantityButton: {
    backgroundColor: "#009343",
    padding: 5,
    borderRadius: 5,
    marginHorizontal: 5,
  },

  quantityText: {
    fontSize: 18,
    fontWeight: "500",
    minWidth: 30,
    textAlign: "center",
  },

  totalText: {
    fontSize: 20,
    fontWeight: "600",
    textAlign: "right",
    color: "#4186FD",
    paddingTop: 10,
    paddingEnd: 30,
  },

  checkoutContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "white",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#ccc",
    flexDirection: "row",
  },

  centerWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    height: 400,
  },

  text: {
    marginTop: 10,
    fontSize: 18,
    color: "#555",
  },

  error: {
    height: 200,
    width: 200,
  },
});

export default AddToCart;