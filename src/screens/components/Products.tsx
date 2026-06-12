import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  ActivityIndicator,
} from "react-native";

import Icon from "react-native-vector-icons/MaterialIcons";
import { useNavigation, useRoute } from "@react-navigation/native";

import CustomHeader from "./CustomHeader";

const Product = () => {
  const navigation = useNavigation();
  const route = useRoute();

  const { selectedValue } = route.params || {};

  const [product, setProduct] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [filterText, setFilterText] = useState("");

  const [loading, setLoading] = useState(true);

  const [showCard, setShowCard] = useState(false);

  const [loadingCategory, setLoadingCategory] = useState(false);

  // DATA STATES
  const [masterCategories, setMasterCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  // FILTER STATES
  const [selectedMaster, setSelectedMaster] = useState(null);
  const [visibleSubCategories, setVisibleSubCategories] = useState([]);
  const [selectedSubCategories, setSelectedSubCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);

  // =========================================
  // GET PRODUCTS
  // =========================================

  const getProduct = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "https://managementsystem.concentics.in/api/get_porduct"
      );

      const json = await response.json();

      if (json && json["Product List"]) {
        let products = json["Product List"];

        if (selectedValue) {
          products = products.filter(
            (item) =>
              item.category === selectedValue ||
              item.brand === selectedValue
          );
        }

        setProduct(products);
        setFilteredProducts(products);
      }
    } catch (error) {
      console.log("Product Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // =========================================
  // GET CATEGORY + BRAND
  // =========================================

  const getCategory = async () => {
    try {
      setLoadingCategory(true);

      const response = await fetch(
        "https://managementsystem.concentics.in/api/get_categorybrand"
      );

      const json = await response.json();

      if (json.success) {
        setMasterCategories(json.categories || []);
        setBrands(json.brands || []);
      }
    } catch (error) {
      console.log("Category Error:", error);
    } finally {
      setLoadingCategory(false);
    }
  };

  // =========================================
  // APPLY FILTER
  // =========================================

  const applyFilters = () => {
    let filtered = [...product];

    // FILTER BY SUB CATEGORY
    if (selectedSubCategories.length > 0) {
      filtered = filtered.filter((item) =>
        selectedSubCategories.includes(String(item.categoryid))
      );
    }

    // FILTER BY BRAND
    if (selectedBrands.length > 0) {
      filtered = filtered.filter((item) =>
        selectedBrands.includes(String(item.brandid))
      );
    }

    // SEARCH FILTER
    if (filterText.trim() !== "") {
      filtered = filtered.filter(
        (item) =>
          item.productname
            ?.toLowerCase()
            .includes(filterText.toLowerCase()) ||
          item.brand
            ?.toLowerCase()
            .includes(filterText.toLowerCase()) ||
          item.category
            ?.toLowerCase()
            .includes(filterText.toLowerCase())
      );
    }

    setFilteredProducts(filtered);

    // CLOSE MODAL AFTER APPLY
    setShowCard(false);
  };

  // =========================================
  // CLEAR FILTER
  // =========================================

  const clearFilters = () => {
    setSelectedMaster(null);
    setVisibleSubCategories([]);
    setSelectedSubCategories([]);
    setSelectedBrands([]);
    setFilterText("");

    setFilteredProducts(product);
  };

  // =========================================
  // TOGGLE SUB CATEGORY
  // =========================================

  const toggleSubCategory = (id) => {
    const stringId = String(id);

    if (selectedSubCategories.includes(stringId)) {
      setSelectedSubCategories(
        selectedSubCategories.filter((item) => item !== stringId)
      );
    } else {
      setSelectedSubCategories([
        ...selectedSubCategories,
        stringId,
      ]);
    }
  };

  // =========================================
  // TOGGLE BRAND
  // =========================================

  const toggleBrand = (id) => {
    const stringId = String(id);

    if (selectedBrands.includes(stringId)) {
      setSelectedBrands(
        selectedBrands.filter((item) => item !== stringId)
      );
    } else {
      setSelectedBrands([...selectedBrands, stringId]);
    }
  };

  useEffect(() => {
    getProduct();
  }, [selectedValue]);

  return (
    <>
      <CustomHeader title="Products" cartRowCount={3} />

      <SafeAreaView style={{ flex: 1 }}>
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => {
              setShowCard(true);
              getCategory();
            }}
            style={styles.plusButton}
          >
            <Icon name="filter-list" size={24} color="white" />
          </TouchableOpacity>

          <TextInput
            style={styles.filterInput}
            placeholder="Search products..."
            placeholderTextColor="#333"
            value={filterText}
            onChangeText={(text) => {
              setFilterText(text);

              if (text === "") {
                applyFilters();
              } else {
                const filtered = product.filter(
                  (item) =>
                    item.productname
                      ?.toLowerCase()
                      .includes(text.toLowerCase()) ||
                    item.brand
                      ?.toLowerCase()
                      .includes(text.toLowerCase()) ||
                    item.category
                      ?.toLowerCase()
                      .includes(text.toLowerCase())
                );

                setFilteredProducts(filtered);
              }
            }}
          />
        </View>

        {/* MODAL */}
        <Modal
          visible={showCard}
          transparent
          animationType="slide"
          onRequestClose={() => setShowCard(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowCard(false)}
              >
                <Icon name="close" size={20} color="black" />
              </TouchableOpacity>

              <Text style={styles.modalTitle}>Filter Options</Text>

              <ScrollView contentContainerStyle={styles.modalScrollView}>
                {/* MASTER CATEGORY */}
                <View style={styles.modalSubTitleCard}>
                  <Text style={styles.modalSubTitle}>
                    Master Category
                  </Text>
                </View>

                {loadingCategory ? (
                  <ActivityIndicator size="large" color="#0000ff" />
                ) : (
                  <View style={styles.categoryCardContainer}>
                    {masterCategories.map((item) => (
                      <TouchableOpacity
                        key={item.id}
                        style={[
                          styles.categoryCard,
                          selectedMaster === item.id &&
                            styles.selectedCard,
                        ]}
                        onPress={() => {
                          setSelectedMaster(item.id);

                          setVisibleSubCategories(
                            item.subcategories || []
                          );

                          setSelectedSubCategories([]);
                        }}
                      >
                        <Image
                          source={{
                            uri:
                              item.image,
                          }}
                          style={styles.categoryImage}
                        />

                        <Text style={styles.categoryText}>
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                {/* SUB CATEGORY */}
                {visibleSubCategories.length > 0 && (
                  <>
                    <View style={styles.modalSubTitleCard}>
                      <Text style={styles.modalSubTitle}>
                        Select Sub Categories
                      </Text>
                    </View>

                    <View style={styles.categoryCardContainer}>
                      {visibleSubCategories.map((item) => (
                        <TouchableOpacity
                          key={item.id}
                          style={[
                            styles.categoryCard,
                            selectedSubCategories.includes(
                              String(item.id)
                            ) && styles.selectedCard,
                          ]}
                          onPress={() =>
                            toggleSubCategory(item.id)
                          }
                        >
                          <Image
                            source={{
                              uri:
                                item.image,
                            }}
                            style={styles.categoryImage}
                          />
                          <Text style={styles.categoryText}>
                            {item.value}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </>
                )}

                {/* BRANDS */}
                <View style={styles.modalSubTitleCard}>
                  <Text style={styles.modalSubTitle}>Brands</Text>
                </View>

                <View style={styles.categoryCardContainer}>
                  {brands.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.categoryCard,
                        selectedBrands.includes(
                          String(item.id)
                        ) && styles.selectedCard,
                      ]}
                      onPress={() => toggleBrand(item.id)}
                    >
                      <View
                        style={{
                          width: 50,
                          height: 50,
                          borderRadius: 25,
                          backgroundColor: "#009343",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <Text
                          style={{
                            color: "white",
                            fontWeight: "bold",
                            fontSize: 18,
                          }}
                        >
                          {item.brandName?.charAt(0)}
                        </Text>
                      </View>

                      <Text style={styles.categoryText}>
                        {item.brandName}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>

                {/* BUTTONS */}
                <View style={styles.buttonRow}>
                  <TouchableOpacity
                    style={styles.clearButton}
                    onPress={clearFilters}
                  >
                    <Text style={styles.buttonText}>
                      Clear Filter
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    style={styles.applyButton}
                    onPress={applyFilters}
                  >
                    <Text style={styles.buttonText}>
                      Apply Filter
                    </Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* PRODUCTS */}
        <ScrollView contentContainerStyle={styles.productList}>
          <View
            style={{
              flexDirection: "row",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            {loading ? (
              <View style={styles.loaderContainer}>
                <ActivityIndicator
                  size="large"
                  color="#0000ff"
                />
              </View>
            ) : filteredProducts.length ? (
              filteredProducts.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.productContainer}
                  onPress={() =>
                    navigation.navigate("ProductDetails", {
                      productdata: item,
                    })
                  }
                >
                  <View style={styles.productCardTr}>
                   <Image
                      source={
                        item?.file &&
                        item.file !== "null" &&
                        item.file !== ""
                          ? {
                              uri: `https://managementsystem.concentics.in/${item.file}`,
                            }
                          : require("../../assets/img/resources/product1.png")
                      }
                      style={styles.catproductImagetr}
                    />

                    <Text style={styles.ProductNameText}>
                      {item.productname}
                    </Text>

                    <Text
                      style={{
                        color: "#555",
                        marginTop: 5,
                        fontSize: 14,
                      }}
                    >
                      {item.brand}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              <View style={styles.centerWrapper}>
                <Image
                  style={styles.error}
                  source={require("../../assets/img/resources/404-Error.png")}
                />

                <Text style={styles.text}>
                  No products found.
                </Text>
              </View>
            )}
          </View>

          <View style={{ paddingBottom: 60 }} />
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  header: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    backgroundColor: "#009343",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    height: 60,
  },

  plusButton: {
    width: 40,
    height: 40,
    backgroundColor: "#007a3a",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    marginRight: 10,
  },

  filterInput: {
    flex: 1,
    height: 40,
    backgroundColor: "white",
    borderRadius: 5,
    paddingHorizontal: 10,
  },

  productList: {
    paddingTop: 70,
    paddingHorizontal: 10,
  },

  productContainer: {
    width: "48%",
    marginBottom: 10,
  },

  productCardTr: {
    padding: 10,
    backgroundColor: "white",
    borderRadius: 5,
    alignItems: "center",
  },

  catproductImagetr: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    borderRadius: 5,
  },

  ProductNameText: {
    fontSize: 16,
    fontWeight: "500",
    color: "#009343",
    marginTop: 10,
    textAlign: "center",
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-start",
    alignItems: "center",
  },

  modalContent: {
    width: "90%",
    height: "85%",
    backgroundColor: "white",
    borderRadius: 10,
    padding: 20,
    top: "7%",
  },

  closeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 1,
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#009343",
  },

  modalScrollView: {
    paddingBottom: 20,
  },

  modalSubTitleCard: {
    marginBottom: 10,
    marginTop: 10,
  },

  modalSubTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2E77F8",
  },

  categoryCardContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  categoryCard: {
    width: "30%",
    padding: 10,
    backgroundColor: "#f8f8f8",
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#eee",
  },

  selectedCard: {
    borderWidth: 2,
    borderColor: "#009343",
    backgroundColor: "#e8fff1",
  },

  categoryImage: {
    width: 50,
    height: 50,
    resizeMode: "contain",
    borderRadius: 5,
  },

  categoryText: {
    fontSize: 14,
    color: "#333",
    marginTop: 8,
    textAlign: "center",
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  centerWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    height: 400,
    width: "100%",
  },

  error: {
    width: 200,
    height: 200,
  },

  text: {
    fontSize: 16,
    color: "#555",
    marginTop: 10,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
    gap: 10,
  },

  clearButton: {
    flex: 1,
    backgroundColor: "#ff3b30",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  applyButton: {
    flex: 1,
    backgroundColor: "#009343",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 15,
  },
});

export default Product;