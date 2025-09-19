import { Link, Slot, Stack } from "expo-router"
import React from "react"
import { View, Text, StyleSheet } from "react-native"

const Layout = () => {
  return <View style={styles.container}>
    <View style={{ flex: 1, width: "100%", backgroundColor: "white" }}>
      <Stack />
    </View>
    <View style={{ width: "100%", flexDirection: "row", height: 100, justifyContent: "space-around", alignItems: "center", backgroundColor: "#eee" }}>
      <Link href="/">Home</Link>
      <Link href="/details">Details</Link>
    </View>
  </View>
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "red",
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default Layout
