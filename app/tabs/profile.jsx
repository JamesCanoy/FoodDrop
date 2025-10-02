import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
  Alert,
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useFood } from "../../hooks/useFood";

export default function Profile() {
  const { currentUser, logout, editProfile } = useFood();
  const [modalVisible, setModalVisible] = useState(false);
  const [name, setName] = useState(currentUser?.name || "");
  const [email, setEmail] = useState(currentUser?.email || "");

  if (!currentUser) {
    return (
      <View style={styles.container}>
        <Ionicons name="person-circle-outline" size={100} color="#FF6B35" />
        <Text style={styles.title}>Not signed in</Text>
        <Text style={styles.subtitle}>Please sign in to view your profile</Text>
      </View>
    );
  }

  const handleSave = async () => {
    const res = await editProfile({ name, email });
    if (res.success) {
      Alert.alert("Profile updated!");
      setModalVisible(false);
    } else {
      Alert.alert("Error", res.error);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Image
          source={{ uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>@{currentUser.name}</Text>
        <Text style={styles.email}>{currentUser.email}</Text>

        <TouchableOpacity
          style={[styles.actionButton, styles.editButton]}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="pencil-outline" size={20} color="#fff" />
          <Text style={styles.actionText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.actionButton, styles.logoutButton]}
          onPress={logout}
        >
          <Ionicons name="log-out-outline" size={24} color="#fff" />
          <Text style={styles.actionText}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      {/* Edit Profile Modal */}
      <Modal visible={modalVisible} animationType="slide" transparent>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Edit Profile</Text>
            <TextInput
              style={styles.input}
              placeholder="Name"
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={styles.input}
              placeholder="Email"
              value={email}
              onChangeText={setEmail}
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.modalButton} onPress={handleSave}>
                <Text style={styles.modalButtonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: "#aaa" }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20, justifyContent: "space-between" },
  content: { flex: 1, justifyContent: "center", alignItems: "center" },
  avatar: { width: 120, height: 120, borderRadius: 60, marginBottom: 20, borderWidth: 3, borderColor: "#FF6B35" },
  name: { fontSize: 26, fontWeight: "bold", color: "#2C3E50" },
  email: { fontSize: 16, color: "#7F8C8D", marginBottom: 20 },
  footer: { width: "100%", marginBottom: 30 },
  actionButton: { flexDirection: "row", alignItems: "center", paddingVertical: 15, paddingHorizontal: 20, borderRadius: 12, justifyContent: "center", marginVertical: 5 },
  actionText: { color: "#fff", fontSize: 18, marginLeft: 10, fontWeight: "600" },
  logoutButton: { backgroundColor: "#E74C3C" },
  editButton: { backgroundColor: "#FF6B35" },
  title: { fontSize: 24, fontWeight: "bold", color: "#2C3E50", marginTop: 20 },
  subtitle: { fontSize: 16, color: "#7F8C8D", marginTop: 5 },

  // Modal
  modalContainer: { flex: 1, justifyContent: "center", backgroundColor: "rgba(0,0,0,0.5)", padding: 20 },
  modalContent: { backgroundColor: "#fff", borderRadius: 15, padding: 20 },
  modalTitle: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 10, padding: 10, marginBottom: 15 },
  modalButtons: { flexDirection: "row", justifyContent: "space-between" },
  modalButton: { flex: 1, backgroundColor: "#FF6B35", padding: 15, borderRadius: 10, alignItems: "center", marginHorizontal: 5 },
  modalButtonText: { color: "#fff", fontWeight: "bold" },
});
