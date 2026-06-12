import React, { useState } from 'react';
import { ScrollView, SafeAreaView, View, Text, Image, FlatList, Dimensions, StyleSheet } from 'react-native';



const Home = () => {
  const coldDringCategory = [
    { id: 1, catImg: require('../src/resources/Sprite.png'), catName: 'Sprite' },
    { id: 2, catImg: require('../src/resources/Limca.png'), catName: 'Limca' },
    { id: 4, catImg: require('../src/resources/Pepsi.png'), catName: 'Pepsi' },
    { id: 3, catImg: require('../src/resources/Coca-Cola.png'), catName: 'Coca Cola' },
  ];

  const waterCategory = [
    { id: 1, catImg: require('../src/resources/Bisleri.png'), catName: 'Bisleri' },
    { id: 2, catImg: require('../src/resources/kinley.png'), catName: 'Kinley' },
    { id: 3, catImg: require('../src/resources/aquafina.png'), catName: 'Aquafina' },
    { id: 4, catImg: require('../src/resources/evian.png'), catName: 'Avian' },
  ];

  const juiceCategory = [
    { id: 1, catImg: require('../src/resources/Maaza.png'), catName: 'Maaza' },
    { id: 2, catImg: require('../src/resources/Slice.png'), catName: 'Slice' },
    { id: 3, catImg: require('../src/resources/Tropicann.png'), catName: 'Tropicana' },
    { id: 4, catImg: require('../src/resources/Minute_Maid.png'), catName: 'Minute Maid' },
  ];

  const FilterByCategorySlider = ({ item }) => (
    <View style={styles.productCard}>
      <Image source={item.catImg} style={styles.productImage} />
      <View>
        <Text style={styles.productName}>{item.catName}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Order By Category */}
        <View>
          <View style={{ padding: 10 }}>
            <Text style={styles.headerText}>Order By Category</Text>
            <Text style={styles.subHeaderText}>Choose your favorite category</Text>
          </View>

          {/* Cold Drinks Category */}
          <View style={{ marginTop: 15 }}>
            <View style={{ flexDirection: 'row' }}>
              <View style={{ flex: 0.75 }}>
                <View style={styles.productCard}>
                  <Image source={require('../src/resources/colddrinkscat.jpg')} style={styles.catproductImage} />
                  <View style={styles.prBg}>
                    <Text style={styles.productName}>Cold Drinks</Text>
                  </View>
                </View>
              </View>
              <View style={{ flex: 2, marginLeft: 25 }}>
                <FlatList
                  contentContainerStyle={{ paddingLeft: 10 }}
                  data={coldDringCategory}
                  renderItem={FilterByCategorySlider}
                  keyExtractor={item => item.id.toString()}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                />
              </View>
            </View>
          </View>

          {/* Water Category */}
          <View style={{ marginTop: 15 }}>
            <View style={{ flexDirection: 'row' }}>
              <View style={{ flex: 0.75 }}>
                <View style={styles.productCard}>
                  <Image source={require('../src/resources/water-botle-combo.jpg')} style={styles.catproductImage} />
                  <View style={[styles.prBg, styles.bg2]}>
                    <Text style={styles.productName}>Water</Text>
                  </View>
                </View>
              </View>
              <View style={{ flex: 2, marginLeft: 25 }}>
                <FlatList
                  contentContainerStyle={{ paddingLeft: 10 }}
                  data={waterCategory}
                  renderItem={FilterByCategorySlider}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                />
              </View>
            </View>
          </View>

          {/* Juice Category */}
          <View style={{ marginTop: 15 }}>
            <View style={{ flexDirection: 'row' }}>
              <View style={{ flex: 0.75 }}>
                <View style={styles.productCard}>
                  <Image source={require('../src/resources/Juice-combo.jpg')} style={styles.catproductImage} />
                  <View style={[styles.prBg, styles.bg3]}>
                    <Text style={styles.productName}>Juice</Text>
                  </View>
                </View>
              </View>
              <View style={{ flex: 2, marginLeft: 25 }}>
                <FlatList
                  contentContainerStyle={{ paddingLeft: 10 }}
                  data={juiceCategory}
                  renderItem={FilterByCategorySlider}
                  horizontal={true}
                  showsHorizontalScrollIndicator={false}
                />
              </View>
            </View>
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'black',
  },
  subHeaderText: {
    fontWeight: 'bold',
    color: '#6A6A6A',
  },
  productCard: {
    margin: 0,
    padding: 8,
    backgroundColor: 'white',
    borderRadius: 5,
    alignItems: 'center',
    marginRight: 16,
  },
  productImage: {
    width: 100,
    height: 100,
    margin: 8,
    resizeMode: 'contain',
  },
  catproductImage: {
    width: 100,
    height: 100,
    marginTop: 16,
    resizeMode: 'contain',
  },
  productName: {
    fontSize: 16,
    color: '#333',
    marginBottom: 4,
    textAlign: 'center',
    padding: 2,
  },
  prBg: {
    backgroundColor: '#FFB3CB',
    width: '100%',
    textAlign: 'center',
    borderBottomRightRadius: 5,
    borderBottomLeftRadius: 5,
  },
  bg2: {
    backgroundColor: '#B3F6FF',
  },
  bg3: {
    backgroundColor: '#6BFFB0',
  },
});

export default Home;
