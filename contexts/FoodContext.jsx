import { router } from "expo-router";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { createContext, useState } from "react";
import { db } from "../firebaseConfig";

export const FoodContext = createContext();

export default function FoodProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  // Create account
  async function createAccount({ name, email, password }) {
    try {
      const q = query(collection(db, "users"), where("email", "==", email));
      let alreadyExists = false;

      await new Promise((resolve) => {
        onSnapshot(q, (snapshot) => {
          if (!snapshot.empty) alreadyExists = true;
          resolve();
        });
      });

      if (alreadyExists) throw new Error("Email already exists");

      const docRef = await addDoc(collection(db, "users"), {
        name,
        email,
        password,
        createdAt: new Date(),
      });

      setCurrentUser({ id: docRef.id, name, email });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }

  // Sign in
  async function signIn({ email, password }) {
    try {
      const q = query(
        collection(db, "users"),
        where("email", "==", email),
        where("password", "==", password)
      );

      return new Promise((resolve) => {
        onSnapshot(q, (snapshot) => {
          if (snapshot.empty) {
            resolve({ success: false, error: "Invalid email or password" });
          } else {
            const userDoc = snapshot.docs[0];
            const userData = { id: userDoc.id, ...userDoc.data() };
            setCurrentUser(userData);
            resolve({ success: true, user: userData });
          }
        });
      });
    } catch (err) {
      return { success: false, error: err.message };
    }
  }

  // Logout
  function logout() {
    setCurrentUser(null);
    router.push("/");
  }

  // Edit Profile
  async function editProfile({ name, email }) {
    if (!currentUser) return { success: false, error: "No user logged in" };

    try {
      // Check if new email is taken
      if (email !== currentUser.email) {
        const q = query(collection(db, "users"), where("email", "==", email));
        const snapshot = await new Promise((resolve) =>
          onSnapshot(q, (snap) => resolve(snap))
        );
        if (!snapshot.empty) throw new Error("Email already taken");
      }

      const userRef = doc(db, "users", currentUser.id);
      await updateDoc(userRef, { name, email });
      setCurrentUser({ ...currentUser, name, email });

      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }

  // Place order
  async function placeOrder(food, quantity) {
    if (!currentUser) return { success: false, error: "Please log in first" };
    try {
      const total = (food.price * quantity).toFixed(2);
      await addDoc(collection(db, "orders"), {
        userId: currentUser.id,
        foodId: food.id,
        foodName: food.name,
        price: food.price,
        quantity,
        total,
        createdAt: new Date(),
      });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }

  // Cancel order
  async function cancelOrder(orderId) {
    try {
      await deleteDoc(doc(db, "orders", orderId));
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  }

  // Subscribe orders in real-time
  function subscribeOrders(callback) {
    if (!currentUser) {
      callback([]);
      return () => {};
    }

    const q = query(collection(db, "orders"), where("userId", "==", currentUser.id));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      let orders = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      orders.sort((a, b) => {
        const aDate = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt);
        const bDate = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt);
        return bDate - aDate;
      });
      callback(orders);
    });

    return unsubscribe;
  }

  return (
    <FoodContext.Provider
      value={{
        createAccount,
        signIn,
        logout,
        editProfile, // ✅ new
        placeOrder,
        cancelOrder,
        subscribeOrders,
        currentUser,
      }}
    >
      {children}
    </FoodContext.Provider>
  );
}
