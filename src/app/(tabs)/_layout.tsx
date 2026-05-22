import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      initialRouteName="home"
      screenOptions={{
        tabBarActiveTintColor: "#208AEF",
        headerShown: true,
      }}
    >
      <Tabs.Screen name="home" options={{ title: "Home" }}  />
      <Tabs.Screen name="search" options={{ title: "Search" }} />
      <Tabs.Screen name="order" options={{ title: "Orders" }} />
      <Tabs.Screen name="profile" options={{ title: "Profile" }} />
    </Tabs>
  );
}
