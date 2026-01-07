import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../constants/Colors";
import SearchBar from "./SearchBar";

const Header = ({ onSearchPress }) => {
  return (
    <View style={styles.headerContainer}>
      <Text style={styles.logo}>SX</Text>
      <SearchBar onFocus={onSearchPress} />
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: Colors.white,
  },
  logo: {
    fontSize: 20,
    fontWeight: "700",
    color: Colors.primary,
    marginRight: 10,
  },
});

export default Header;
