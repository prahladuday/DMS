import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    SafeAreaView,
    ScrollView,
    Image,
    ActivityIndicator,
} from "react-native";

import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRoute } from "@react-navigation/native";

import CustomBottomTabs from "./CustomBottomTabs";
import CustomHeader from "./CustomHeader";
import API from "../Auth/API";

const Inventory = () => {

    const route = useRoute();

    // GET USER DATA FROM HIERARCHY SCREEN
    const hierarchyUser = route.params?.hierarchyUser;

    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // SELECTED USER INFO
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        fetchInventoryProducts();
    }, []);

    const fetchInventoryProducts = async () => {
        try {

            setLoading(true);
            setError(null);

            let userRegId = "";
            let userRoleId = "";

            // =========================================
            // IF OPEN FROM HIERARCHY SCREEN
            // =========================================
            if (hierarchyUser) {

                userRegId = hierarchyUser.id;
                userRoleId = hierarchyUser.roleid;

                setSelectedUser(hierarchyUser);

                console.log("Hierarchy User ID:", userRegId);
                console.log("Hierarchy Role ID:", userRoleId);

            }

            // =========================================
            // NORMAL INVENTORY FLOW
            // =========================================
            else {

                userRegId = await AsyncStorage.getItem("UserRegId");
                userRoleId = await AsyncStorage.getItem("UserRoleId");

                console.log("Storage User ID:", userRegId);
                console.log("Storage Role ID:", userRoleId);
            }

            // =========================================
            // INVENTORY API
            // =========================================
            const inventoryUrl =
                `https://managementsystem.concentics.in/api/get_inventory?uid=${userRegId}&rid=${userRoleId}`;

            console.log("Inventory URL:", inventoryUrl);

            // =========================================
            // FETCH API
            // =========================================
            const response = await fetch(inventoryUrl);

            const result = await response.json();

            console.log("Inventory API Response:", result);

            // =========================================
            // CHECK RESPONSE
            // =========================================
            if (
                result.status === true &&
                Array.isArray(result.data)
            ) {

                let productsArray = [];

                result.data.forEach((userItem) => {

                    if (Array.isArray(userItem.inventories)) {

                        userItem.inventories.forEach((inventoryItem) => {

                            const product =
                                inventoryItem.product || {};

                            const batch =
                                product.batch || {};

                            const price =
                                batch.price || {};

                            productsArray.push({

                                id: product.id || "",

                                productname:
                                    product.name || "",

                                productprice:
                                    price.productPrice || "",

                                category:
                                    product.category || "",

                                image: product.image
                                    ? `${API.imageBaseUrl}${product.image}`
                                    : "https://via.placeholder.com/100",

                                weight:
                                    `${product.weightnum || ""} ${product.weightclass || ""}`,

                                inventory:
                                    inventoryItem.inventery || "0",

                                batchno:
                                    batch.batchno || "",
                            });
                        });
                    }
                });

                console.log(
                    "Formatted Products:",
                    productsArray
                );

                setFilteredProducts(productsArray);

            } else {

                setFilteredProducts([]);
            }

        } catch (error) {

            console.log(
                "Inventory Fetch Error:",
                error
            );

            setError(
                "Failed to fetch products. Please check your network connection."
            );

        } finally {

            setLoading(false);
        }
    };

    // =========================================
    // LOADER
    // =========================================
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

    // =========================================
    // ERROR
    // =========================================
    if (error) {
        return (
            <SafeAreaView style={{ flex: 1 }}>
                <Text style={styles.errorText}>
                    {error}
                </Text>
            </SafeAreaView>
        );
    }

    return (
        <>
            <CustomHeader
                title="Dashboard"
                cartRowCount={3}
            />

            <SafeAreaView style={{ flex: 1 }}>
                <ScrollView
                    contentContainerStyle={{
                        flexGrow: 1,
                        backgroundColor: "#F6F6F6",
                        paddingBottom: 120,
                    }}
                >
                    <View>

                        {/* ========================================= */}
                        {/* PAGE HEADING */}
                        {/* ========================================= */}
                        <Text style={styles.PageHeading}>
                            Inventory
                        </Text>

                        {/* ========================================= */}
                        {/* USER DETAILS CARD */}
                        {/* ========================================= */}
                        {selectedUser && (
                            <View style={styles.userCard}>

                                <Text style={styles.userName}>
                                    {selectedUser.username}
                                </Text>

                                <Text style={styles.userInfo}>
                                    Role ID : {selectedUser.roleid}
                                </Text>

                                <Text style={styles.userInfo}>
                                    Email : {selectedUser.email}
                                </Text>

                                <Text style={styles.userInfo}>
                                    Contact : {selectedUser.contact}
                                </Text>

                                <Text style={styles.userInfo}>
                                    City : {selectedUser.city}
                                </Text>

                                <Text style={styles.userInfo}>
                                    State : {selectedUser.state}
                                </Text>

                                <Text style={styles.userInfo}>
                                    Status : {selectedUser.active}
                                </Text>

                            </View>
                        )}

                        {/* ========================================= */}
                        {/* PRODUCT LIST */}
                        {/* ========================================= */}
                        {filteredProducts.length > 0 ? (

                            filteredProducts.map(
                                (product, index) => (

                                    <View
                                        key={index}
                                        style={styles.productCard}
                                    >
                                        <View
                                            style={{
                                                flexDirection: "row",
                                                gap: 20,
                                            }}
                                        >

                                            {/* IMAGE */}
                                            <View
                                                style={{
                                                    flex: 1,
                                                }}
                                            >
                                                <Image
                                                    source={
                                                        product.image !== null &&
                                                        product.image !== "" &&
                                                        product.image !== "null"

                                                            ? {
                                                                uri: product.image,
                                                            }

                                                            : require("../../assets/img/resources/product1.png")
                                                    }

                                                    style={
                                                        styles.productImage
                                                    }
                                                />
                                            </View>

                                            {/* DETAILS */}
                                            <View
                                                style={{
                                                    flex: 2,
                                                }}
                                            >

                                                <Text
                                                    style={
                                                        styles.productName
                                                    }
                                                >
                                                    {
                                                        product.productname
                                                    }
                                                </Text>

                                                <Text
                                                    style={
                                                        styles.productCategory
                                                    }
                                                >
                                                    Category:{" "}
                                                    {
                                                        product.category
                                                    }
                                                </Text>

                                                <Text
                                                    style={
                                                        styles.productWeight
                                                    }
                                                >
                                                    Size:{" "}
                                                    {
                                                        product.weight
                                                    }
                                                </Text>

                                                <Text
                                                    style={
                                                        styles.productInventory
                                                    }
                                                >
                                                    Inventory:{" "}
                                                    {
                                                        product.inventory
                                                    }
                                                </Text>

                                            </View>
                                        </View>
                                    </View>
                                )
                            )

                        ) : (

                            <Text style={styles.noDataText}>
                                No products available.
                            </Text>
                        )}
                    </View>
                </ScrollView>
            </SafeAreaView>

            {/* <CustomBottomTabs /> */}
        </>
    );
};

const styles = StyleSheet.create({

    loaderContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },

    // =========================================
    // USER CARD
    // =========================================
    userCard: {
        backgroundColor: "#FFFFFF",
        marginHorizontal: 10,
        marginTop: 10,
        borderRadius: 10,
        padding: 15,
        elevation: 4,
    },

    userName: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#2E77F8",
        marginBottom: 10,
    },

    userInfo: {
        fontSize: 14,
        color: "#555",
        marginBottom: 5,
    },

    // =========================================
    // PRODUCT CARD
    // =========================================
    productCard: {
        marginTop: 10,
        padding: 10,
        backgroundColor: "white",
        borderRadius: 5,
        alignItems: "center",
        marginHorizontal: 10,
    },

    PageHeading: {
        color: "#2E77F8",
        paddingHorizontal: 10,
        fontSize: 20,
        fontWeight: "bold",
        paddingTop: 10,
    },

    productImage: {
        width: 100,
        height: 100,
        borderRadius: 5,
        resizeMode: "contain",
    },

    productName: {
        fontSize: 18,
        fontWeight: "bold",
        color: "#2E77F8",
        marginTop: 10,
    },

    productCategory: {
        fontSize: 14,
        color: "#555",
    },

    productWeight: {
        fontSize: 14,
        color: "#555",
    },

    productInventory: {
        fontSize: 14,
        color: "#009343",
        marginTop: 5,
        fontWeight: "bold",
    },

    errorText: {
        color: "red",
        fontSize: 16,
        textAlign: "center",
        marginTop: 20,
    },

    noDataText: {
        fontSize: 16,
        color: "#555",
        textAlign: "center",
        marginTop: 20,
    },
});

export default Inventory;