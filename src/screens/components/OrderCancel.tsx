import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const OrderCancel = ({ route }) => {
    const navigation = useNavigation();
    const { orderId } = route.params || {}; // Pass orderId if available

    const handleContinueShopping = () => {
        // Navigate to the Home screen or any other relevant screen
        navigation.navigate('Checkout');
    };

    return (
        <SafeAreaView style={styles.container}>
        <View style={styles.content}>
            <Image
                source={require('../../assets/img/resources/order-cancel.png')} // Add a relevant success icon in the assets folder
                style={styles.successImage}
            />
            <Text style={styles.successText}>Order Declined !</Text>
            {orderId && (
                <Text style={styles.orderIdText}>Your Order ID: {orderId}</Text>
            )}
            <Text style={styles.infoText}>"We’re sorry, but your order could not be processed at this time. Please try again later. If the issue persists, contact our support team for assistance."</Text>
            
            <TouchableOpacity style={styles.continueButton} onPress={handleContinueShopping}>
                <Text style={styles.continueButtonText}>Try Again</Text>
            </TouchableOpacity>
        </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F9F9F9',
    },
    content: {
        alignItems: 'center',
        padding: 20,
        borderRadius: 10,
    },
    successImage: {
        width: 100,
        height: 100,
        marginBottom: 20,
        padding:10,
        backgroundColor:'white',
        borderRadius:5,
    },
    successText: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#ff0000',
        marginBottom: 10,
    },
    orderIdText: {
        fontSize: 16,
        color: '#333',
        marginBottom: 20,
    },
    infoText: {
        fontSize: 14,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
    },
    continueButton: {
        backgroundColor: '#2E77F8',
        borderRadius: 5,
        paddingVertical: 10,
        paddingHorizontal: 30,
    },
    continueButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default OrderCancel;
