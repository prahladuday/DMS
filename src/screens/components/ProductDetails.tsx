import React, { useState, useEffect } from "react";
import { useRoute } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import RNPickerSelect from "react-native-picker-select";

import CustomHeader from "./CustomHeader";
import API from "../Auth/API";

const ProductDetails = () => {

  const navigation = useNavigation();
  const route = useRoute();
const productInfo = fullProductData || productdata;
  const { productdata } = route.params;
  const cleanDescription = productInfo?.description
  ? productInfo.description.replace(/<[^>]*>/g, "")
  : "";

const galleryImages = productInfo?.image
  ? productInfo.image.split(",").filter(img => img.trim() !== "")
  : [];

  const [quantity, setQuantity] = useState(1);

  const [selectedOption, setSelectedOption] = useState(null);

  const [productPrice, setProductPrice] = useState("");

  const [prTotal, setPrTotal] = useState(0);

  const [batchList, setBatchList] = useState([]);

  const [selectedBatch, setSelectedBatch] = useState(null);
  const [userRoleId, setUserRoleId] = useState("");
  const [productNotAvailable, setProductNotAvailable] =
    useState(false);

  const [fullProductData, setFullProductData] =
    useState(null);

  const bulkQty = productdata.quantity;

  const imgUrl =
    "https://applubricant.vandemileagerlubricant.com/image/";

  // ==================================================
  // FETCH PRODUCT DATA
  // ==================================================

  useEffect(() => {
    fetchProductPrice();
  }, []);
  const restrictedRoles = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
  ];

  const hidePrice =
    restrictedRoles.includes(
      String(userRoleId)
    );

  const hidePriceAndButtons =
    restrictedRoles.includes(
      String(userRoleId)
    );
  const fetchProductPrice = async () => {

    try {

      const roleId =
        await AsyncStorage.getItem("UserRoleId");

      setUserRoleId(roleId);

      const userState =
        await AsyncStorage.getItem("UserState");

      console.log("ROLE ID =>", roleId);
      console.log("USER STATE =>", userState);

      const apiUrl =
        `https://managementsystem.concentics.in/api/get_porduct?pid=${productdata.id}&role=${roleId}&state=${userState}`;

      console.log("API URL =>", apiUrl);

      const response = await fetch(apiUrl);

      const json = await response.json();

      console.log(
        "FULL PRODUCT RESPONSE =>",
        JSON.stringify(json, null, 2)
      );

      // ============================================
      // PRODUCT NOT AVAILABLE
      // ============================================

      if (
        !json ||
        json.Status !== "Success" ||
        !json["Product List"] ||
        json["Product List"].length === 0
      ) {

        setProductNotAvailable(true);

        setProductPrice("");

        setPrTotal(0);

        setBatchList([]);

        return;
      }

      // ============================================
      // PRODUCT AVAILABLE
      // ============================================

      const product =
        json["Product List"][0];

      setFullProductData(product);

      setProductNotAvailable(false);

      // ============================================
      // BATCH LIST CREATE
      // ============================================

      if (
        product.batches &&
        product.batches.length > 0
      ) {

        const formattedBatches = product.batches.map((item) => {

          const batchPrice = Number(
            item?.price_table?.productPrice ||
            0
          );

          return {
            label: restrictedRoles.includes(String(roleId))
              ? `Batch ${item.batchno}`
              : `Batch ${item.batchno} - ₹ ${batchPrice}`,

            value: item.id,

            price: batchPrice,

            batchData: item,
          };
        });

        console.log("FORMATTED BATCHES =>", formattedBatches);

        setBatchList(formattedBatches);

        if (formattedBatches.length > 0) {

          const firstBatch = formattedBatches[0];

          setSelectedBatch(firstBatch);

          setProductPrice(firstBatch.price);

          setPrTotal(firstBatch.price);
        }

        // ========================================
        // DEFAULT FIRST BATCH
        // ========================================

        const firstBatch =
          formattedBatches[0];

        setSelectedBatch(firstBatch);

        setProductPrice(
          Number(firstBatch.price)
        );

        setPrTotal(
          Number(firstBatch.price)
        );
      }

    } catch (error) {

      console.log(
        "PRODUCT API ERROR =>",
        error
      );

      setProductNotAvailable(true);
    }
  };

  // ==================================================
  // UPDATE TOTAL
  // ==================================================

  const updateTotalAmount = (
    qty,
    option,
    price
  ) => {

    if (!price) {
      setPrTotal(0);
      return;
    }

    if (option === "Bulk") {

      setPrTotal(
        qty * bulkQty * price
      );

    } else {

      setPrTotal(
        qty * price
      );
    }
  };

  // ==================================================
  // INCREMENT
  // ==================================================

  const incrementQuantity = () => {

    if (!selectedOption) {
      alert("Select your type first");
      return;
    }

    setQuantity((prev) => {

      const newQty = prev + 1;

      updateTotalAmount(
        newQty,
        selectedOption,
        productPrice
      );

      return newQty;
    });
  };

  // ==================================================
  // DECREMENT
  // ==================================================

  const decrementQuantity = () => {

    if (!selectedOption) {
      alert("Select your type first");
      return;
    }

    if (quantity > 1) {

      setQuantity((prev) => {

        const newQty = prev - 1;

        updateTotalAmount(
          newQty,
          selectedOption,
          productPrice
        );

        return newQty;
      });
    }
  };

  // ==================================================
  // QUANTITY CHANGE
  // ==================================================

  const handleQuantityChange = (value) => {

    if (!selectedOption) {
      alert("Select your type first");
      return;
    }

    const numericValue =
      parseInt(value, 10);

    if (
      !isNaN(numericValue) &&
      numericValue > 0
    ) {

      setQuantity(numericValue);

      updateTotalAmount(
        numericValue,
        selectedOption,
        productPrice
      );
    }
  };

  // ==================================================
  // BUY NOW
  // ==================================================

  const handleBuyNow = () => {

    if (productNotAvailable) {
      return;
    }

    if (!selectedOption) {
      alert("Please select an option.");
      return;
    }

    const baseQuantity =
      selectedOption === "Bulk"
        ? bulkQty
        : 1;

    const totalQuantity =
      quantity * baseQuantity;

    const totalAmount =
      selectedOption === "Bulk"
        ? quantity * bulkQty * productPrice
        : quantity * productPrice;

    const productDetails = {

      id: productdata.id,

      productName:
        productdata.productname,

      image:
        productdata.image_url
          ? productdata.image_url
          : "default_image.png",

      grams:
        `${productdata.weightnum} ${productdata.weihgtclass}`,

      quantity,

      option: selectedOption,

      bulkQty,

      totalQuantity,

      batchId:
        selectedBatch?.batchData?.id || "",

      batchNo:
        selectedBatch?.batchData?.batchno || "",

      productPrice,

      totalAmount,

      priceId:
        selectedBatch?.batchData?.price_table?.id || "",
    };

    navigation.navigate(
      "Checkout",
      {
        productDetails,
        grandTotal: totalAmount,
      }
    );
  };

  // ==================================================
  // ADD TO CART
  // ==================================================

  const handleAddToCart = async () => {

    if (productNotAvailable) {
      return;
    }

    if (!selectedOption) {
      alert("Please select an option.");
      return;
    }

    try {

      const baseQuantity =
        selectedOption === "Bulk"
          ? bulkQty
          : 1;

      const totalQuantity =
        quantity * baseQuantity;

      const totalAmount =
        selectedOption === "Bulk"
          ? quantity * bulkQty * productPrice
          : quantity * productPrice;

      const productDetails = {

        id: productdata.id,

        productName:
          productdata.productname,

        image:
          productdata.image_url
            ? productdata.image_url
            : "",

        grams:
          `${productdata.weightnum} ${productdata.weihgtclass}`,

        quantity,

        option: selectedOption,

        bulkQty,

        totalQuantity,

        batchId:
          selectedBatch?.batchData?.id || "",

        batchNo:
          selectedBatch?.batchData?.batchno || "",

        productPrice,

        totalAmount,

        priceId:
          selectedBatch?.batchData?.price_table?.id || "",
      };

      const existingCart =
        await AsyncStorage.getItem(
          "cartItems"
        );

      const cartItems =
        existingCart
          ? JSON.parse(existingCart)
          : [];

      cartItems.push(productDetails);

      await AsyncStorage.setItem(
        "cartItems",
        JSON.stringify(cartItems)
      );

      alert("Product added to cart");

      navigation.navigate(
        "AddToCart",
        { cartItems }
      );

    } catch (error) {

      console.log(
        "ADD TO CART ERROR =>",
        error
      );
    }
  };
  const BASE_URL = "https://managementsystem.concentics.in/";

// const cleanDescription = productdata?.description
//   ? productdata.description.replace(/<[^>]*>/g, "")
//   : "";

// const galleryImages = productdata?.image
//   ? productdata.image.split(",").filter(img => img.trim() !== "")
//   : [];


const [selectedImage, setSelectedImage] = useState(null);

useEffect(() => {
  if (productInfo?.file) {
    setSelectedImage(
      `${BASE_URL}${productInfo.file}`
    );
  }
}, [productInfo]);

  return (
    <>
      <CustomHeader
        title="Product Details"
      />

      <SafeAreaView
        style={{
          flex: 1,
          backgroundColor: "#F6F6F6",
          paddingBottom: 190,
        }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
          }}
        >
          <View style={{ padding: 10 }}>

            <View style={styles.productCard}>

              <Image
                source={
                  productdata?.file &&
                    productdata.file !== "null" &&
                    productdata.file !== ""
                    ? {
                      uri: `https://managementsystem.concentics.in/${productdata.file}`,
                    }
                    : require("../../assets/img/resources/product1.png")
                }
                style={styles.productImage}
              />

              <Text style={styles.productTitle}>
                {productdata.productname} /{" "}
                {productdata.weightnum}{" "}
                {productdata.weihgtclass}
              </Text>

              <Text>
                Product ID : {productdata.id}
              </Text>

              {/* ================================= */}
              {/* PRODUCT NOT AVAILABLE */}
              {/* ================================= */}

              {productNotAvailable ? (

                <View
                  style={
                    styles.notAvailableBadge
                  }
                >
                  <Text
                    style={
                      styles.notAvailableText
                    }
                  >
                    This product not available
                    for this state
                  </Text>
                </View>

              ) : (

                <>
                  {!hidePriceAndButtons && (
                    <Text style={styles.productPrice}>
                      ₹ {productPrice} /-
                    </Text>
                  )}

                  {/* ========================== */}
                  {/* BATCH DROPDOWN */}
                  {/* ========================== */}

                  <View
                    style={{
                      width: "100%",
                      marginTop: 10,
                    }}
                  >
                    <RNPickerSelect
                      onValueChange={(value) => {

                        const selected =
                          batchList.find(
                            (item) =>
                              item.value === value
                          );

                        if (selected) {

                          setSelectedBatch(
                            selected
                          );

                          setProductPrice(
                            Number(
                              selected.price
                            )
                          );

                          updateTotalAmount(
                            quantity,
                            selectedOption,
                            Number(
                              selected.price
                            )
                          );
                        }
                      }}
                      items={batchList}
                      value={
                        selectedBatch?.value
                      }
                      placeholder={{
                        label:
                          "Select Batch",
                        value: null,
                      }}
                      style={
                        pickerSelectStyles
                      }
                    />
                  </View>
                </>
              )}

              <Text style={styles.description}>
                {productdata.description}
              </Text>

              <Text>
                Bulk Qty : {bulkQty} / Per Box
              </Text>
            </View>
          </View>
        </ScrollView>

        {/* ================================= */}
        {/* BOTTOM SECTION */}
        {/* ================================= */}

        <View
          style={
            styles.fixedButtonContainer
          }
        >

          {!productNotAvailable &&
            !hidePriceAndButtons && (
              <Text style={styles.productPrice}>
                Payable Amount :
                ₹ {prTotal} /-
              </Text>
            )}

          <View style={styles.drpWidth}>
            <RNPickerSelect
              onValueChange={(value) => {

                setSelectedOption(value);

                updateTotalAmount(
                  quantity,
                  value,
                  productPrice
                );
              }}
              items={[
                {
                  label: "In Bulk",
                  value: "Bulk",
                },
                {
                  label: "In Quantity",
                  value: "Quantity",
                },
              ]}
              placeholder={{
                label:
                  "Select an option",
                value: null,
              }}
              style={pickerSelectStyles}
            />
          </View>

          <View
            style={
              styles.quantityContainer
            }
          >
            <TouchableOpacity
              onPress={
                decrementQuantity
              }
              style={
                styles.quantityButton
              }
              disabled={
                productNotAvailable ||
                hidePriceAndButtons
              }
            >
              <Text
                style={
                  styles.quantityButtonText
                }
              >
                -
              </Text>
            </TouchableOpacity>

            <TextInput
              style={
                styles.quantityInput
              }
              value={String(quantity)}
              keyboardType="numeric"
              onChangeText={
                handleQuantityChange
              }
              editable={
                !productNotAvailable &&
                !hidePriceAndButtons
              }
            />

            <TouchableOpacity
              onPress={
                incrementQuantity
              }
              style={
                styles.quantityButton
              }
              disabled={
                productNotAvailable ||
                hidePriceAndButtons
              }
            >
              <Text
                style={
                  styles.quantityButtonText
                }
              >
                +
              </Text>
            </TouchableOpacity>
          </View>

          <View
            style={{
              flexDirection: "row",
            }}
          >

            {/* ADD TO CART */}

            <TouchableOpacity
              style={[
                styles.cartButton,
                (productNotAvailable ||
                  hidePriceAndButtons) &&
                styles.disabledButton,
              ]}
              onPress={
                handleAddToCart
              }
              disabled={
                productNotAvailable ||
                hidePriceAndButtons
              }
            >
              <Text style={styles.btnText}>
                Add To Cart
              </Text>
            </TouchableOpacity>

            {/* BUY NOW */}

            <TouchableOpacity
              style={[
                styles.buyButton,
                (productNotAvailable ||
                  hidePriceAndButtons) &&
                styles.disabledButton,
              ]}
              onPress={handleBuyNow}
              disabled={
                productNotAvailable ||
                hidePriceAndButtons
              }
            >
              <Text style={styles.btnText}>
                Buy Now
              </Text>
            </TouchableOpacity>

          </View>
        </View>
      </SafeAreaView>
    </>
  );
};

const pickerSelectStyles = {

  inputAndroid: {
    fontSize: 16,
    color: "black",
    backgroundColor: "#f6f6f6",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
    marginVertical: 5,
    height: 50,
  },
};

const styles = StyleSheet.create({

  productPrice: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#2E77F8",
    textAlign: "center",
    paddingVertical: 10,
  },

  productCard: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
    marginBottom: 10,
  },

  drpWidth: {
    paddingStart: "15%",
    paddingEnd: "15%",
  },

  productImage: {
    width: 150,
    height: 150,
    borderRadius: 5,
  },

  productTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#009343",
    marginVertical: 10,
  },

  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    justifyContent: "center",
    marginBottom: 20,
  },

  quantityButton: {
    backgroundColor: "#4186FD",
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 5,
  },

  quantityButtonText: {
    color: "white",
    fontSize: 18,
  },

  quantityInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    width: 50,
    height: 35,
    color: "black",
    textAlign: "center",
    marginHorizontal: 5,
    borderRadius: 5,
  },

  description: {
    fontSize: 14,
    color: "black",
    padding: 10,
    textAlign: "left",
  },

  fixedButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: "space-around",
    padding: 10,
    backgroundColor: "white",
    elevation: 5,
  },

  cartButton: {
    backgroundColor: "#28a745",
    borderRadius: 5,
    padding: 10,
    flex: 1,
    marginHorizontal: 5,
    alignItems: "center",
  },

  buyButton: {
    backgroundColor: "#007bff",
    borderRadius: 5,
    padding: 10,
    flex: 1,
    marginHorizontal: 5,
    alignItems: "center",
  },

  disabledButton: {
    backgroundColor: "#C9C9C9",
    opacity: 0.7,
  },

  btnText: {
    paddingTop: 5,
    color: "white",
    fontSize: 16,
  },

  notAvailableBadge: {
    backgroundColor: "#FCC6BB",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    marginTop: 10,
  },

  notAvailableText: {
    color: "#C82909",
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default ProductDetails;