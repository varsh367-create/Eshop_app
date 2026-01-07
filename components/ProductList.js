import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Colors } from "../constants/Colors";

const ProductList = ({ products }) => {
  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={styles.title}>For You</Text>
        <TouchableOpacity>
          <Text style={styles.titleBtn}>See All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={products}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            <Image source={{ uri: item.images[0] }} style={styles.productImg} />
            <TouchableOpacity style={styles.bookmarkBtn}>
              <Ionicons name="heart-outline" size={22} color={Colors.black} />
            </TouchableOpacity>
            <View style={styles.productInfo}>
              <Text style={styles.price}>${item.price}</Text>
              <View style={styles.ratingWrapper}>
                <Ionicons name="star" size={16} color={"#D4AF37"} />
                <Text style={styles.rating}>4.7</Text>
              </View>
            </View>
            <Text style={styles.title}>{item.title}</Text>
          </View>
        )}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: Colors.black,
  },
  titleBtn: {
    fontSize: 14,
    fontWeight: "500",
    color: Colors.black,
  },
  itemContainer: {
    flex: 1,
    marginVertical: 5,
    padding: 10,
    backgroundColor: "#f5f5f5",
    borderRadius: 5,
    alignItems: "center",
    elevation: 3,
  },
  productImg: {
    width: 170,
    height: 200,
    borderRadius: 10,
    resizeMode: "cover",
    marginBottom: 10,
  },
  bookmarkBtn: {
    position: "absolute",
    right: 20,
    top: 20,
    padding: 5,
    borderRadius: 30,
    backgroundColor: "rgba(255,255,255,0.6)",
  },
  productInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
    width: "100%",
    paddingHorizontal: 10,
  },
  price: {
    fontSize: 16,
    fontWeight: "700",
    color: Colors.primary,
  },
  ratingWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  rating: {
    fontSize: 14,
    color: Colors.gray,
  },
});

export default ProductList;
