// app/Home.js
import { useState } from "react";
import {
    FlatList,
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
import { useFood } from "../../hooks/useFood";

const categories = [
  { id: "1", name: "Burgers", image: "https://www.allrecipes.com/thmb/5JVfA7MxfTUPfRerQMdF-nGKsLY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/25473-the-perfect-basic-burger-DDMFS-4x3-56eaba3833fd4a26a82755bcd0be0c54.jpg" },
  { id: "2", name: "Pizza", image: "https://uk.ooni.com/cdn/shop/articles/20220211142645-margherita-9920_e41233d5-dcec-461c-b07e-03245f031dfe.jpg?v=1737105431" },
  { id: "3", name: "Noodles", image: "https://i.pinimg.com/736x/b5/34/2b/b5342b1b8882da30cfedf78609eda755.jpg" },
  { id: "4", name: "Healthy", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa7SstcVQ8IkIndP-K9E2J2Tm2tt9hogq1Gg&s" },
  { id: "5", name: "Desserts", image: "https://flouringkitchen.com/wp-content/uploads/2023/07/BW1A4089-2.jpg" },
];

const featuredFoods = [
  { id: "f1", name: "Cheese Burger", price: 8.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcGxEgjnbzZTQXZJgnWRSkVL-wIRxMSl1GBw&s" },
  { id: "f2", name: "Pepperoni Pizza", price: 12.49, image: "https://www.hunts.com/sites/g/files/qyyrlu211/files/uploadedImages/img_6934_48664.jpg" },
  { id: "f3", name: "Ramen Bowl", price: 9.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTUwihdCPWIasbekd-dXqJbmjr6Yvv5mD6VQ&s" },
  { id: "f4", name: "Chocolate Cake", price: 5.5, image: "https://www.hersheyland.com/content/dam/hersheyland/en-us/recipes/recipe-images/40-hersheys-deep-dark-chocolate-cake.jpg" },
  { id: "f5", name: "Salad Bowl", price: 6.75, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjY1COzcGmA0fh5wzi8TjMtT2YxYqOlIOnNA&s" },
];

export default function Home() {
  const { placeOrder } = useFood();
  const [selectedFood, setSelectedFood] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [modalVisible, setModalVisible] = useState(false);

  const handleOrder = async () => {
    const res = await placeOrder(selectedFood, quantity);
    if (res.success) {
      alert("Order placed successfully!");
      setModalVisible(false);
      setQuantity(1);
    } else {
      alert(res.error);
    }
  };

  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appName}>FoodDrop</Text>
        </View>

        {/* Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <FlatList
            horizontal
            data={categories}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.categoryCard}>
                <Image source={{ uri: item.image }} style={styles.categoryImage} />
                <Text style={styles.categoryText}>{item.name}</Text>
              </TouchableOpacity>
            )}
          />
        </View>

        {/* Featured Foods (Vertical Grid) */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Featured</Text>
          <FlatList
            data={featuredFoods}
            keyExtractor={(item) => item.id}
            numColumns={2} // grid 2 columns
            scrollEnabled={false} // disable scroll inside, let parent ScrollView handle
            columnWrapperStyle={{ justifyContent: "space-between" }}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.foodCard}
                onPress={() => {
                  setSelectedFood(item);
                  setModalVisible(true);
                }}
              >
                <Image source={{ uri: item.image }} style={styles.foodImage} />
                <Text style={styles.foodName}>{item.name}</Text>
                <Text style={styles.foodPrice}>${item.price}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      </ScrollView>

      {/* Order Modal */}
      <Modal visible={modalVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedFood && (
              <>
                <Image source={{ uri: selectedFood.image }} style={styles.modalImage} />
                <Text style={styles.modalFoodName}>{selectedFood.name}</Text>
                <Text style={styles.modalFoodPrice}>${selectedFood.price}</Text>

                {/* Quantity Controls */}
                <View style={styles.qtyRow}>
                  <TouchableOpacity style={styles.qtyBtn} onPress={decreaseQty}>
                    <Text style={styles.qtyBtnText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.qtyValue}>{quantity}</Text>
                  <TouchableOpacity style={styles.qtyBtn} onPress={increaseQty}>
                    <Text style={styles.qtyBtnText}>+</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.totalText}>
                  Total: ${(selectedFood.price * quantity).toFixed(2)}
                </Text>

                <TouchableOpacity style={styles.orderBtn} onPress={handleOrder}>
                  <Text style={styles.orderBtnText}>Order Now</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.orderBtn, { backgroundColor: "#ccc" }]}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.orderBtnText}>Cancel</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 20, paddingTop: 50 },

  header: { flexDirection: "row", justifyContent: "flex-start", marginBottom: 20 },
  appName: { fontSize: 28, fontWeight: "bold", color: "#FF6B35" },

  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", color: "#2C3E50", marginBottom: 10 },

  categoryCard: {
    backgroundColor: "#FFEEE6",
    padding: 10,
    borderRadius: 15,
    marginRight: 15,
    alignItems: "center",
    width: 90,
  },
  categoryImage: { width: 40, height: 40, marginBottom: 5, borderRadius: 8 },
  categoryText: { fontSize: 14, fontWeight: "600", color: "#FF6B35", textAlign: "center" },

  foodCard: {
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    alignItems: "center",
    width: "48%",
    elevation: 3,
  },
  foodImage: { width: 100, height: 100, marginBottom: 10, borderRadius: 10 },
  foodName: { fontSize: 16, fontWeight: "bold", color: "#2C3E50", textAlign: "center" },
  foodPrice: { fontSize: 14, color: "#FF6B35", marginTop: 5 },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#FFF",
    padding: 25,
    borderRadius: 15,
    width: "85%",
    alignItems: "center",
  },
  modalImage: { width: 140, height: 140, borderRadius: 12, marginBottom: 10 },
  modalFoodName: { fontSize: 20, fontWeight: "bold", marginTop: 5, color: "#2C3E50" },
  modalFoodPrice: { fontSize: 18, color: "#FF6B35", marginVertical: 5 },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
  },
  qtyBtn: {
    backgroundColor: "#FF6B35",
    borderRadius: 8,
    padding: 10,
    marginHorizontal: 15,
  },
  qtyBtnText: { color: "#fff", fontSize: 20, fontWeight: "bold" },
  qtyValue: { fontSize: 18, fontWeight: "bold", color: "#2C3E50" },

  totalText: { fontSize: 18, marginVertical: 10, fontWeight: "600" },

  orderBtn: {
    backgroundColor: "#FF6B35",
    padding: 12,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  orderBtnText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
