import React, { useEffect, useRef, useState } from "react";
import { View, Image, ScrollView, StyleSheet, Dimensions } from "react-native";

const Slider = ({ images }) => {

    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollViewRef = useRef();

    useEffect(() => {
        const interval = setInterval(() => {
            const nextIndex = (currentIndex + 1) % images.length;
            setCurrentIndex(nextIndex);
            scrollViewRef.current.scrollTo({ x: nextIndex * Dimensions.get('window').width, animated: true });
        }, 3000);

        return () => clearInterval(interval);
    }, [currentIndex]);

    const onDotPress = (index) => {
        setCurrentIndex(index);
        scrollViewRef.current.scrollTo({ x: index * Dimensions.get('window').width, animated: true });
    };

    return (
        <View style={s.mainContainer}>
            <View style={s.container}>
                <ScrollView
                    ref={scrollViewRef}
                    horizontal
                    pagingEnabled
                    showsHorizontalScrollIndicator={false}
                >
                    {images.map((image, index) => (
                        <View key={index} style={s.imageWrapper}>
                            <Image source={image} style={s.img} />
                        </View>
                    ))}
                </ScrollView>
            </View>
        </View>
    );
}

const s = StyleSheet.create({
    mainContainer: {
        padding:20,
        paddingTop:0
        },
    container: {
        borderRadius: 10,
        overflow: 'hidden', 
    },
    imageWrapper: {
        width: Dimensions.get('window').width,
        borderRadius: 10,
        overflow: 'hidden',
    },
    img: {
        height: 180,
        width: '90%',
        resizeMode: 'cover',
        borderRadius:10,
    },
});

export default Slider;
