import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Link } from "expo-router";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "lightblue",
  },
});

const Home = () => {
  return <View style={styles.container}>
    <Text>Page 2</Text>
    <Link href="/">Go to Home</Link>
  </View>;
};


export default Home;