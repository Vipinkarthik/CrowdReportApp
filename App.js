import React from "react";
import { View, SafeAreaView, StyleSheet, Dimensions } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Home from "./screens/Home";
import Reports from "./screens/Reports";
import MapScreen from "./screens/Map";
import Notifications from "./screens/Notifications";
import Profile from "./screens/Profile";
import LoginScreen from "./screens/LoginScreen";
import Signup from "./screens/Signup";
import ReportIssue from "./screens/ReportIssue"; // new screen
import BottomNav from "./components/BottomNav";

const Stack = createStackNavigator();
const { width } = Dimensions.get("window");

// --- Screen Wrapper with SafeArea + BottomNav ---
const ScreenWrapper = ({ children, navigation, current }) => (
  <SafeAreaView style={styles.safeArea}>
    <View style={styles.container}>
      <View style={styles.content}>{children}</View>
      <BottomNav navigation={navigation} current={current} />
    </View>
  </SafeAreaView>
);

// --- App Stack ---
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
        {/* Auth Screens */}
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Signup" component={Signup} />

        {/* Main Screens with BottomNav */}
        <Stack.Screen name="Home">
          {props => (
            <ScreenWrapper {...props} current="Home">
              <Home {...props} />
            </ScreenWrapper>
          )}
        </Stack.Screen>

        <Stack.Screen name="Reports">
          {props => (
            <ScreenWrapper {...props} current="Reports">
              <Reports {...props} />
            </ScreenWrapper>
          )}
        </Stack.Screen>

        <Stack.Screen name="Map">
          {props => (
            <ScreenWrapper {...props} current="Map">
              <MapScreen {...props} />
            </ScreenWrapper>
          )}
        </Stack.Screen>

        <Stack.Screen name="Notifications">
          {props => (
            <ScreenWrapper {...props} current="Notifications">
              <Notifications {...props} />
            </ScreenWrapper>
          )}
        </Stack.Screen>

        <Stack.Screen name="Profile">
          {props => (
            <ScreenWrapper {...props} current="Profile">
              <Profile {...props} />
            </ScreenWrapper>
          )}
        </Stack.Screen>

        {/* New Report Issue Screen (full screen, no BottomNav) */}
        <Stack.Screen name="ReportIssue" component={ReportIssue} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

// --- Styles ---
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { flex: 1 },
  content: { flex: 1, paddingBottom: 70 }, 
});
