import React, { useEffect, useState, useRef } from 'react';
import {
  ScrollView,
  SafeAreaView,
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import Slider from './Slider';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CustomBottomTabs from './CustomBottomTabs';
import CustomHeader from './CustomHeader';

const Home = () => {
  const navigation = useNavigation();
  const flatListRef = useRef(null);
const [userRoleId, setUserRoleId] = useState('');
  const [getCategory, setGetCategory] = useState([]);
  const [products, setProducts] = useState([]);

  let currentIndex = 0;

  const images = [
    require('../../assets/img/resources/vande-slider-02.jpg'),
    require('../../assets/img/resources/vande-slider-01.png'),
    require('../../assets/img/resources/vande-slider-03.jpg'),
  ];

  // =========================================
  // FETCH TRENDING PRODUCTS
  // =========================================

 useEffect(() => {
  const fetchProducts = async () => {
    try {
      const roleId = (
        await AsyncStorage.getItem('UserRoleId')
      )?.trim();

      setUserRoleId(roleId);

      const userState = (
        await AsyncStorage.getItem('UserState')
      )?.trim();

      const sellerId = (
        await AsyncStorage.getItem('sellerId')
      )?.trim();

      console.log('User Role:', roleId);
      console.log('User State:', userState);
      console.log('Seller Id:', sellerId);

      const response = await fetch(
        `https://managementsystem.concentics.in/api/get_porduct?role=${roleId}&state=${userState}`
      );

      const json = await response.json();

      if (json && json['Product List']) {
        const productData = json['Product List'];

        const updatedProducts = productData
          .slice(0, 3)
          .map(item => ({
            ...item,
            productprice:
              item.productPrice ||
              item.productprice ||
              item.price ||
              item.mrp ||
              '0',
          }));

        setProducts(updatedProducts);
      }
    } catch (error) {
      console.log('Product Error:', error);
    }
  };

  fetchProducts();
}, []);

  // =========================================
  // FETCH CATEGORY
  // =========================================

  const fetchCategories = async () => {
    try {
      const response = await fetch(
        'https://managementsystem.concentics.in/api/get_categorybrand'
      );

      const json = await response.json();

      if (json.success) {
        let allCategories = [];

        json.categories.forEach((masterCategory) => {
          if (masterCategory.subcategories) {
            allCategories.push(...masterCategory.subcategories);
          }
        });

        setGetCategory(allCategories);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // =========================================
  // AUTO CATEGORY SLIDER
  // =========================================

  useEffect(() => {
    const interval = setInterval(() => {
      if (getCategory.length > 0) {
        flatListRef.current?.scrollToIndex({
          index: currentIndex,
          animated: true,
        });

        currentIndex =
          (currentIndex + 2) % getCategory.length;
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [getCategory]);

  // =========================================
  // PRODUCT CARD
  // =========================================

  const renderProductCard = ({ item }) => {
  const hidePrice = [
    '1',
    '2',
    '3',
    '4',
    '5',
    '6',
    '7',
  ].includes(userRoleId);

  return (
    <TouchableOpacity
      key={item.id}
      style={styles.productContainer}
      onPress={() =>
        navigation.navigate('ProductDetails', {
          productdata: item,
        })
      }
    >
      <View style={styles.card}>
        <Image
          source={
            item?.image_url
              ? { uri: item.image_url }
              : item?.file
              ? {
                  uri: `https://managementsystem.concentics.in/${item.file}`,
                }
              : require("../../assets/img/resources/product1.png")
          }
          style={styles.image}
        />

        <Text style={styles.productNameTreanding}>
          {item.productname}
        </Text>

        {!hidePrice && (
          <Text style={styles.productPrice}>
            ₹ {item.productprice} /-
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

  // =========================================
  // CATEGORY CARD
  // =========================================

  const renderCategoryItem = ({ item }) => (
    <TouchableOpacity
      style={{ flex: 1 }}
      onPress={() =>
        navigation.navigate('Product', {
          selectedValue: item.value,
        })
      }
    >
      <View style={styles.productCard}>
        <Image
          source={{
            uri: item.image,
          }}
          style={styles.catproductImage}
        />

        <View style={styles.prBg}>
          <Text style={styles.productName}>
            {item.value}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <>
      <CustomHeader title="Dashboard" cartRowCount={3} />

      <SafeAreaView style={{ paddingBottom: 60 }}>
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            backgroundColor: '#F6F6F6',
          }}
        >
          {/* Main Slider */}
          <View style={{ marginTop: 15 }}>
            <Slider images={images} />
          </View>

          {/* Top Section */}
          <View style={{ marginTop: 5 }}>
            <View style={{ paddingHorizontal: 10 }}>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <View style={styles.productCardTr}>
                    <Image
                      source={require('../../assets/img/resources/image-2.png')}
                      style={{
                        height: 140,
                        width: 150,
                      }}
                    />
                  </View>
                </View>

                <View style={{ flex: 1 }}>
                  <View
                    style={{
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <View style={{ flex: 1 }}>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate('Product')
                        }
                      >
                        <View style={styles.AlertCard01}>
                          <Text style={{ color: 'white' }}>
                            Trending Product
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>

                    <View style={{ flex: 1 }}>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate('Inventory')
                        }
                      >
                        <View style={styles.AlertCard02}>
                          <Text style={{ color: 'white' }}>
                            Products Inventory
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>

                    <View style={{ flex: 1 }}>
                      <TouchableOpacity
                        onPress={() =>
                          navigation.navigate('HierarchyScreen')
                        }
                      >
                        <View style={styles.AlertCard03}>
                          <Text style={{ color: 'white' }}>
                            User Hierarchy
                          </Text>
                        </View>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Trending Products */}
          <View style={{ padding: 10 }}>
            <Text style={styles.headerText}>
              Trending Products
            </Text>
          </View>

          <View
            style={{
              marginTop: 5,
              flexDirection: 'row',
              flexWrap: 'wrap',
              gap: 10,
              paddingHorizontal: 10,
            }}
          >
            <View>
              {products.length > 0 ? (
                <FlatList
                  data={products}
                  renderItem={renderProductCard}
                  keyExtractor={(item) =>
                    item.id.toString()
                  }
                  horizontal
                  contentContainerStyle={
                    styles.cardContainer
                  }
                  showsHorizontalScrollIndicator={false}
                />
              ) : (
                <Text style={styles.loadingText}>
                  Loading...
                </Text>
              )}
            </View>
          </View>

          {/* Product Category */}
          <View style={{ padding: 10 }}>
            <Text style={styles.headerText}>
              Product Category
            </Text>
          </View>

          <FlatList
            ref={flatListRef}
            data={getCategory}
            renderItem={renderCategoryItem}
            keyExtractor={(item) =>
              item.id.toString()
            }
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{
              backgroundColor: '#E9EEFF',
              padding: 10,
            }}
            pagingEnabled
          />
        </ScrollView>
      </SafeAreaView>

      {/* <CustomBottomTabs/> */}
    </>
  );
};

const styles = StyleSheet.create({
  productPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#2E77F8',
  },

  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E77F8',
  },

  cardContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
  },

  card: {
  backgroundColor: '#fff',
  borderRadius: 7,
  shadowColor: '#2E77F8',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.3,
  shadowRadius: 7,
  elevation: 5,
  marginHorizontal: 5,
  padding: 10,
  alignItems: 'center',
  width: 120,
  overflow: 'hidden',
  borderBottomColor: '#2E77F8',
  borderBottomWidth: 4,
  minHeight: 180,
},

  image: {
    width: 150,
    height: 100,
    resizeMode: 'contain',
    marginBottom: 8,
  },

  productNameTreanding: {
    fontSize: 14,
    textAlign: 'center',
    color: '#009343',
  },

  loadingText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
  },

  productCardTr: {
    borderRadius: 5,
    alignItems: 'center',
  },

  AlertCard01: {
    padding: 10,
    backgroundColor: '#2E77F8',
    borderRadius: 5,
    alignItems: 'center',
  },

  AlertCard02: {
    padding: 10,
    backgroundColor: '#4CAF50',
    borderRadius: 5,
    alignItems: 'center',
  },

  AlertCard03: {
    padding: 10,
    backgroundColor: '#2E77F8',
    borderRadius: 5,
    alignItems: 'center',
  },

  catproductImagetr: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },

  productCard: {
    margin: 10,
    backgroundColor: 'white',
    borderRadius: 5,
    alignItems: 'center',
  },

  catproductImage: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
  },

  prBg: {
    backgroundColor: '#2E77F8',
    width: '100%',
    alignItems: 'center',
    borderBottomRightRadius: 5,
    borderBottomLeftRadius: 5,
  },

  productName: {
    fontSize: 16,
    color: 'white',
    padding: 5,
    textAlign: 'center',
  },
});

export default Home;