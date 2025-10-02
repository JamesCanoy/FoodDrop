import { Ionicons } from "@expo/vector-icons";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useFood } from "../../hooks/useFood";

export default function Profile() {
  const { currentUser, logout } = useFood();

  if (!currentUser) {
    return (
      <View style={styles.container}>
        <Ionicons name="person-circle-outline" size={100} color="#FF6B35" />
        <Text style={styles.title}>Not signed in</Text>
        <Text style={styles.subtitle}>Please sign in to view your profile</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Profile Content */}
      <View style={styles.content}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
          }}
          style={styles.avatar}
        />

        <Text style={styles.name}>@{currentUser.name}</Text>
        <Text style={styles.email}>{currentUser.email}</Text>
      </View>

      {/* Logout at bottom */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.logoutButton]}
          onPress={logout}
        >
          <Ionicons name="log-out-outline" size={24} color="#fff" />
          <Text style={styles.actionText}>Sign Out</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: "#fff", 
    padding: 20, 
    justifyContent: "space-between" 
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#FF6B35",
  },
  name: { fontSize: 26, fontWeight: "bold", color: "#2C3E50" },
  email: { fontSize: 16, color: "#7F8C8D", marginBottom: 30 },
  footer: {
    width: "100%",
    marginBottom: 30, // adds space from bottom
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FF6B35",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 12,
    justifyContent: "center",
  },
  actionText: { 
    color: "#fff", 
    fontSize: 18, 
    marginLeft: 10, 
    fontWeight: "600" 
  },
  logoutButton: { backgroundColor: "#E74C3C" },
  title: { fontSize: 24, fontWeight: "bold", color: "#2C3E50", marginTop: 20 },
  subtitle: { fontSize: 16, color: "#7F8C8D", marginTop: 5 },
});
