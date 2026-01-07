import React, { useEffect, useState } from "react";
import { View, StyleSheet } from "react-native";
import Header from "../components/Header";
import CategoryList from "../components/CategoryList";
import ProductList from "../components/ProductList";
import axios from "axios";

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/categories").then(({ data }) => setCategories(data));
    axios.get("http://localhost:8000/saleProducts").then(({ data }) => setProducts(data));
  }, []);

  return (
    <View style={styles.container}>
      <Header />
      <CategoryList categories={categories} />
      <ProductList products={products} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", paddingTop: 25 },
});


