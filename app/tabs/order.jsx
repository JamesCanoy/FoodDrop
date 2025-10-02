import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useFood } from "../../hooks/useFood";

export default function Order() {
  const { currentUser, subscribeOrders, cancelOrder } = useFood();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      setLoading(false);
      return;
    }

    const unsubscribe = subscribeOrders((data) => {
      setOrders(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  async function handleCancel(orderId) {
    if (Platform.OS === "web") {
      // ✅ Web: use confirm()
      const confirmCancel = window.confirm("Are you sure you want to cancel this order?");
      if (confirmCancel) {
        const result = await cancelOrder(orderId);
        if (!result.success) {
          alert("Error: " + result.error);
        }
      }
    } else {
      // ✅ Mobile: use Alert.alert()
      Alert.alert("Cancel Order", "Are you sure you want to cancel this order?", [
        { text: "No" },
        {
          text: "Yes, Cancel",
          style: "destructive",
          onPress: async () => {
            const result = await cancelOrder(orderId);
            if (!result.success) {
              Alert.alert("Error", result.error);
            }
          },
        },
      ]);
    }
  }

  if (!currentUser) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>⚠️ Please log in to see your orders.</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#ff6b35" />
        <Text style={styles.message}>Loading your orders...</Text>
      </View>
    );
  }

  if (orders.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>🛒 No orders yet. Start adding some food!</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🛒 My Orders</Text>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <Text style={styles.foodName}>{item.foodName}</Text>
            <Text style={styles.details}>
              {item.quantity} × ₱{Number(item.price).toFixed(2)}
            </Text>
            <Text style={styles.total}>Total: ₱{Number(item.total).toFixed(2)}</Text>
            <Text style={styles.date}>
              {item.createdAt?.toDate
                ? item.createdAt.toDate().toLocaleString()
                : "Pending..."}
            </Text>

            {/* ✅ Cancel Order button */}
            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => handleCancel(item.id)}
            >
              <Text style={styles.cancelText}>❌ Cancel</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff8f0", padding: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", color: "#ff6b35", marginBottom: 15 },
  message: { fontSize: 16, color: "#444", textAlign: "center", marginTop: 10 },
  orderCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  foodName: { fontSize: 18, fontWeight: "bold", color: "#333" },
  details: { fontSize: 14, color: "#777", marginTop: 4 },
  total: { fontSize: 16, fontWeight: "bold", color: "#ff6b35", marginTop: 6 },
  date: { fontSize: 12, color: "#aaa", marginTop: 6 },
  cancelButton: {
    marginTop: 10,
    padding: 8,
    backgroundColor: "#ffe0e0",
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  cancelText: { color: "#d9534f", fontWeight: "bold" },
});
