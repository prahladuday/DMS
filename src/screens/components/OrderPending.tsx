import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    View,
    ScrollView,
    ActivityIndicator,
    TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const OrderPending = () => {
    const [penOrderList, setPendingOrderList] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigation = useNavigation();

    const handleOrderPress = (order) => {
        navigation.navigate("GetOrderDetails", { order });
    };

    useEffect(() => {
        getPendingOrder();
    }, []);

    const getPendingOrder = async () => {
        try {
            setLoading(true);

            // GET USER ID
            const userId = await AsyncStorage.getItem("UserID");
            const ragisternum = await AsyncStorage.getItem("UserRegId");
            console.log("UserID Tets:", ragisternum);

            // NEW API
            const url = `https://managementsystem.concentics.in/api/get_orderlist?userid=${ragisternum}`;

            console.log("API URL:", url);

            // FETCH API
            const response = await fetch(url);

            // JSON RESPONSE
            const result = await response.json();

            console.log("Order Response:", result);

            // CHECK RESPONSE
            if (
                result.Status === "Success" &&
                Array.isArray(result["order List"])
            ) {

                // FILTER ONLY PENDING ORDERS
                const filterOrder = result["order List"].filter((item) => {
                    return item.orderstatus?.includes("pending");
                });

                console.log("Pending Orders:", filterOrder);

                setPendingOrderList(filterOrder);

            } else {
                setPendingOrderList([]);
            }

        } catch (error) {
            console.error("Error fetching orders:", error);

            Alert.alert(
                "Error",
                "Failed to fetch orders. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    // LOADER
    if (loading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color="#4CAF50" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContainer}>

                {penOrderList.length > 0 ? (

                    penOrderList.map((item, index) => (

                        <TouchableOpacity
                            key={index}
                            onPress={() => handleOrderPress(item)}
                        >
                            <View style={styles.orderCard}>

                                <View
                                    style={{
                                        flexDirection: "row",
                                        justifyContent: "space-between",
                                    }}
                                >
                                    <Text style={styles.orderId}>
                                        Order Id : VML/{item.order_id}
                                    </Text>

                                    <Text
                                        style={[
                                            styles.orderStatus,
                                            styles.inTransit,
                                        ]}
                                    >
                                        Order Pending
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
                                            {new Date(
                                                item.created_at
                                            ).toLocaleDateString()}
                                        </Text>
                                    </View>

                                    <View
                                        style={{
                                            paddingVertical: 5,
                                            flexDirection: "row",
                                            justifyContent: "space-between",
                                        }}
                                    >
                                        <Text>Order Total</Text>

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
                    ))

                ) : (

                    <View style={styles.loaderContainer}>
                        <Text style={styles.noOrders}>
                            No pending orders found.
                        </Text>
                    </View>
                )}
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F6F6F6",
    },

    scrollContainer: {
        paddingHorizontal: 10,
        paddingTop: 10,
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

    loaderContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop: 50,
    },

    orderStatus: {
        fontSize: 12,
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 5,
        color: "black",
        backgroundColor: "#ffc107",
    },

    delivered: {
        backgroundColor: "#4CAF50",
        color: "#fff",
    },

    inTransit: {
        backgroundColor: "#ffc107",
        color: "#000",
    },

    totalPrice: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#333",
        textAlign: "right",
    },

    noOrders: {
        textAlign: "center",
        marginTop: 20,
        fontSize: 16,
        color: "#555",
    },
});

export default OrderPending;