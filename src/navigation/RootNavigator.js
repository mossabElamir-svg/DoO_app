import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useAuth } from "../context/AuthContext";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import HomeDashboardScreen from "../screens/HomeDashboardScreen";
import PatientProfileScreen from "../screens/PatientProfileScreen";
import ConnectScreen from "../screens/ConnectScreen";
import SOSScreen from "../screens/SOSScreen";
import NotificationsScreen from "../screens/NotificationsScreen";

const Stack = createNativeStackNavigator();

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeDashboardScreen} />
      <Stack.Screen name="PatientProfile" component={PatientProfileScreen} options={{ headerShown: true, title: "" }} />
      <Stack.Screen name="Connect" component={ConnectScreen} options={{ headerShown: true, title: "" }} />
      <Stack.Screen name="SOS" component={SOSScreen} options={{ headerShown: true, title: "" }} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ headerShown: true, title: "Notifications" }} />
    </Stack.Navigator>
  );
}

export default function RootNavigator() {
  const { user, initializing } = useAuth();

  if (initializing) return null;

  return (
    <NavigationContainer>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
