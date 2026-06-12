import React, { useState } from "react";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import DeliveredOrders from "./DeliveredOrders";
import OrderPending from "./OrderPending";
import ConfirmOrder from "./ConfirmOrder";
import CustomHeader from "./CustomHeader";

const OrderHistory = () => {
    const [selectedCategory, setSelectedCategory] = useState("Pending"); // Default to Delivered

    const renderContent = () => {
        switch (selectedCategory) {
            case "Pending":
                return <OrderPending />;
            case "Confirmed":
                return <ConfirmOrder />;
            case "Delivered":
                return <DeliveredOrders />;
            default:
                return <Text>No Category Selected</Text>;
        }
    };

    return (
        <>
        <CustomHeader title="Orders"  />
        <View style={styles.container}>
            {/* Category Buttons */}
            <View style={styles.buttonRow}>
                <TouchableOpacity
                    onPress={() => setSelectedCategory("Pending")}
                    style={[
                        styles.button,
                        selectedCategory === "Pending" && styles.activeButton,
                    ]}
                >
                    <Text
                        style={[
                            styles.buttonText,
                            selectedCategory === "Pending" && styles.activeButtonText,
                        ]}
                    >
                        Pending Orders
                    </Text>
                </TouchableOpacity>
                {/* <TouchableOpacity
                    onPress={() => setSelectedCategory("Confirmed")}
                    style={[
                        styles.button,
                        selectedCategory === "Confirmed" && styles.activeButton,
                    ]}
                >
                    <Text
                        style={[
                            styles.buttonText,
                            selectedCategory === "Confirmed" && styles.activeButtonText,
                        ]}
                    >
                        Confirmed Orders
                    </Text>
                </TouchableOpacity> */}
                <TouchableOpacity
                    onPress={() => setSelectedCategory("Delivered")}
                    style={[
                        styles.button,
                        selectedCategory === "Delivered" && styles.activeButton,
                    ]}
                >
                    <Text
                        style={[
                            styles.buttonText,
                            selectedCategory === "Delivered" && styles.activeButtonText,
                        ]}
                    >
                        Delivered Orders
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Render the Selected Category Component */}
            <View style={styles.contentContainer}>{renderContent()}</View>
        </View>
        </>
        
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        backgroundColor: "#F6F6F6",
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
    },
    button: {
        flex: 1,
        marginHorizontal: 5,
        paddingVertical: 10,
        borderRadius: 5,
        backgroundColor: "#E0E0E0",
        alignItems: "center",
    },
    activeButton: {
        backgroundColor: "#26b0ff",
    },
    buttonText: {
        fontSize: 12,
        fontWeight: "700",
        color: "#333",
    },
    activeButtonText: {
        color: "#FFF",
    },
    contentContainer: {
        flex: 1,
    },
});

export default OrderHistory;
