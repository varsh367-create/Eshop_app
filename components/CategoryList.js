import React from "react";
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from "react-native";
import { Colors } from "../constants/Colors";

const CategoryList = ({ categories }) => {
  return (
    <View>
      <View style={styles.sectionHeader}>
        <Text style={styles.title}>Categories</Text>
        <TouchableOpacity>
          <Text style={styles.titleBtn}>See All</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={categories}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity>
            <View style={styles.item}>
             <Image source={{ uri: item.image }} style={styles.itemImg} />
              <Text style={styles.categoryTitle}>{item.name}</Text>
            </View>
          </TouchableOpacity>
        )}
        contentContainerStyle={{ paddingHorizontal: 20 }}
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
  item: {
    marginVertical: 10,
    gap: 2,
    alignItems: "center",
    marginLeft: 6,
    marginHorizontal:8,
  },
  itemImg: {
    width: 50,
    height: 50,
    borderRadius: 30,
    backgroundColor: Colors.lightGray,
  },
  categoryTitle: {
    marginTop: 5,
    fontSize: 13,
    fontWeight: "600",
    color: Colors.black,
  },
});

export default CategoryList;
