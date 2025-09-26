import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

const BottomNav = ({ navigation, current }) => {
  const navItems = [
    { label: "Home", icon: "home-outline", screen: "Home" },
    { label: "Reports", icon: "document-text-outline", screen: "Reports" },
    { label: "Map", icon: "map-outline", screen: "Map" },
    { label: "Profile", icon: "person-outline", screen: "Profile" },
  ];

  return (
    <View style={styles.navBar}>
      {navItems.map((item) => (
        <TouchableOpacity
          key={item.label}
          style={styles.navItem}
          onPress={() => navigation.navigate(item.screen)}
        >
          <Ionicons
            name={item.icon}
            size={24}
            color={current === item.screen ? "#1E3A8A" : "#666"}
          />
          <Text style={[styles.navText, current === item.screen && { color: "#1E3A8A" }]}>
            {item.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  navBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    height: 60,
    width: width,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
    backgroundColor: "#fff",
    position: "absolute",
    bottom: 0,
  },
  navItem: { alignItems: "center" },
  navText: { fontSize: 10, marginTop: 2 },
});

export default BottomNav;
