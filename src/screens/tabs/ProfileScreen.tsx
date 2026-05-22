import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { ScreenContainer } from "@/components/common/ScreenContainer";
import { COLORS } from "@/constants/colors";
import { useCart } from "@/context/CartContext";

const MENU_ITEMS = [
  { icon: "location-outline" as const, label: "Delivery Address", value: "Kolkata, India" },
  { icon: "card-outline" as const, label: "Payment Methods", value: "2 cards saved" },
  { icon: "heart-outline" as const, label: "Favorites", value: "8 items" },
  { icon: "notifications-outline" as const, label: "Notifications", value: "On" },
  { icon: "settings-outline" as const, label: "Settings", value: "" },
  { icon: "help-circle-outline" as const, label: "Help & Support", value: "" },
] as const;

export function ProfileScreen() {
  const { itemCount } = useCart();

  return (
    <ScreenContainer edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Text style={styles.title}>Profile</Text>

        <View style={styles.profileCard}>
          <Image
            source="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"
            style={styles.avatar}
          />
          <View style={styles.profileInfo}>
            <Text style={styles.name}>Soumen Das</Text>
            <Text style={styles.email}>soumen@foodapp.com</Text>
            {itemCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>
                  {itemCount} item{itemCount > 1 ? "s" : ""} in cart
                </Text>
              </View>
            )}
          </View>
          <Pressable style={styles.editButton}>
            <Ionicons name="create-outline" size={20} color={COLORS.orange} />
          </Pressable>
        </View>

        <View style={styles.menu}>
          {MENU_ITEMS.map((item) => (
            <Pressable key={item.label} style={styles.menuItem}>
              <View style={styles.menuIcon}>
                <Ionicons name={item.icon} size={22} color={COLORS.orange} />
              </View>
              <View style={styles.menuBody}>
                <Text style={styles.menuLabel}>{item.label}</Text>
                {item.value ? (
                  <Text style={styles.menuValue}>{item.value}</Text>
                ) : null}
              </View>
              <Ionicons
                name="chevron-forward"
                size={20}
                color={COLORS.textMuted}
              />
            </Pressable>
          ))}
        </View>

        <Pressable style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={22} color="#DC2626" />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scroll: {
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.text,
    paddingHorizontal: 20,
    paddingTop: 8,
    marginBottom: 20,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    padding: 16,
    backgroundColor: "#F9FAFB",
    borderRadius: 16,
    marginBottom: 24,
    gap: 14,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  profileInfo: {
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
  },
  email: {
    fontSize: 13,
    color: COLORS.textMuted,
  },
  cartBadge: {
    alignSelf: "flex-start",
    backgroundColor: COLORS.orange,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginTop: 4,
  },
  cartBadgeText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "600",
  },
  editButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
  },
  menu: {
    marginHorizontal: 20,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F0F0F0",
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#FFF4EC",
    alignItems: "center",
    justifyContent: "center",
  },
  menuBody: {
    flex: 1,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
  },
  menuValue: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 2,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginHorizontal: 20,
    marginTop: 24,
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#FECACA",
    backgroundColor: "#FEF2F2",
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#DC2626",
  },
});
