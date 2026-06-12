import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DashboardTabs from './TabsNavigation'; 
const OrderConfirm = ({ route }) => {
    const navigation = useNavigation();
    const { orderId } = route.params || {}; // Pass orderId if available

    const handleContinueShopping = () => {
        // Navigate to the Home screen or any other relevant screen
        navigation.navigate('CustomBottomTabs');
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Image
                    source={require('../../assets/img/resources/order-success.png')} // Add a relevant success icon in the assets folder
                    style={styles.successImage}
                />
                <Text style={styles.successText}>Order Placed Successfuly !</Text>
                {orderId && (
                    <Text style={styles.orderIdText}>Your Order ID: {orderId}</Text>
                )}
                <Text style={styles.infoText}>Thank you for your order! A confirmation email has been sent to you shortly.</Text>
                
                <TouchableOpacity style={styles.continueButton} onPress={handleContinueShopping}>
                    <Text style={styles.continueButtonText}>Continue Shopping</Text>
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
        color: '#009343',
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
        backgroundColor: '#009343',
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

export default OrderConfirm;
