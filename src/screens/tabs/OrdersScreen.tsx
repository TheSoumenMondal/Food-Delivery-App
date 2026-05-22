import { Ionicons } from "@expo/vector-icons";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

import { ScreenContainer } from "@/components/common/ScreenContainer";
import { COLORS } from "@/constants/colors";
import { useCart } from "@/context/CartContext";

export function OrdersScreen() {
  const { items, total, itemCount, removeItem } = useCart();

  return (
    <ScreenContainer edges={["top"]}>
      <View style={styles.header}>
        <Text style={styles.title}>Orders</Text>
        <Text style={styles.subtitle}>
          {itemCount > 0
            ? `${itemCount} item${itemCount > 1 ? "s" : ""} in your cart`
            : "Your cart is empty"}
        </Text>
      </View>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="cart-outline" size={64} color={COLORS.border} />
            <Text style={styles.emptyTitle}>No orders yet</Text>
            <Text style={styles.emptyText}>
              Tap + on Home or Search to add food to your cart
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardInfo}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.meta}>
                Qty {item.quantity} · ${item.price.toFixed(2)} each
              </Text>
            </View>
            <View style={styles.cardRight}>
              <Text style={styles.lineTotal}>
                ${(item.price * item.quantity).toFixed(2)}
              </Text>
              <Pressable onPress={() => removeItem(item.id)} hitSlop={8}>
                <Ionicons name="trash-outline" size={20} color="#DC2626" />
              </Pressable>
            </View>
          </View>
        )}
      />

      {items.length > 0 && (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
          </View>
          <Pressable style={styles.checkoutButton}>
            <Text style={styles.checkoutText}>Place Order</Text>
          </Pressable>
        </View>
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 120,
    flexGrow: 1,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
  },
  cardInfo: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.text,
  },
  meta: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginTop: 4,
  },
  cardRight: {
    alignItems: "flex-end",
    gap: 8,
  },
  lineTotal: {
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
  },
  empty: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.text,
  },
  emptyText: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: "center",
    paddingHorizontal: 32,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    gap: 12,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalLabel: {
    fontSize: 16,
    color: COLORS.textMuted,
  },
  totalValue: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.text,
  },
  checkoutButton: {
    backgroundColor: COLORS.orange,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
  },
  checkoutText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
