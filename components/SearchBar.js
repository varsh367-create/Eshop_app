import React from "react";
import { View, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Colors } from "../constants/Colors";

const SearchBar = ({ onFocus }) => {
  return (
    <View style={styles.searchWrapper}>
      <TextInput placeholder="Search" style={styles.searchBar} onFocus={onFocus} />
      <TouchableOpacity onPress={onFocus}>
        <Ionicons name="search" size={22} color="#666" style={styles.icon} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  searchWrapper: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.background,
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 40,
  },
  searchBar: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  icon: {
    marginLeft: 5,
  },
});

export default SearchBar;
