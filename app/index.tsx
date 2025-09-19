import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { Link } from "expo-router";

import TestImg from "../assets/img/images.jpeg";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "yellow",
  },
});

const Home = () => {
  return <View style={styles.container}>
    <Text>Home Screen</Text>
    <Text>Welcome to the Home Screen!</Text>
    <Image source={TestImg} />
    <Link href="/details">Go to Details</Link>
  </View>;
};


export default Home;