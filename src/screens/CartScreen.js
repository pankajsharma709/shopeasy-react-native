import { useContext } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CartContext } from "../context/CartContext";

export default function CartScreen() {
  const { items, removeFromCart, increaseQty, decreaseQty, getCartTotal } =
    useContext(CartContext);

  const total = getCartTotal();

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>

        <Text style={styles.price}>₹ {item.price}</Text>

        {/* Quantity Controls */}
        <View style={styles.qtyRow}>
          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => decreaseQty(item.id)}
          >
            <Text style={styles.qtyText}>-</Text>
          </TouchableOpacity>

          <Text style={styles.qty}>{item.qty}</Text>

          <TouchableOpacity
            style={styles.qtyBtn}
            onPress={() => increaseQty(item.id)}
          >
            <Text style={styles.qtyText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.removeBtn}
          onPress={() => removeFromCart(item.id)}
        >
          <Text style={styles.removeText}>Remove</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>My Cart</Text>

      {items.length === 0 ? (
        <Text style={styles.empty}>Your cart is empty</Text>
      ) : (
        <>
          <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
          />

          <View style={styles.totalContainer}>
            <Text style={styles.totalText}>Total: ₹ {total.toFixed(2)}</Text>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 10,
  },

  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
    color: "#666",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 10,
    marginVertical: 8,
    padding: 10,
    elevation: 2,
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },

  content: {
    flex: 1,
    marginLeft: 10,
  },

  title: {
    fontSize: 14,
    fontWeight: "bold",
  },

  price: {
    fontSize: 14,
    marginVertical: 3,
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 5,
  },

  qtyBtn: {
    backgroundColor: "#ddd",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 5,
  },

  qtyText: {
    fontSize: 16,
    fontWeight: "bold",
  },

  qty: {
    marginHorizontal: 10,
    fontSize: 14,
  },

  removeBtn: {
    backgroundColor: "#ff4d4d",
    padding: 6,
    borderRadius: 5,
    alignSelf: "flex-start",
    marginTop: 5,
  },

  removeText: {
    color: "#fff",
    fontSize: 12,
  },

  totalContainer: {
    padding: 15,
    backgroundColor: "#fff",
    marginTop: 10,
  },

  totalText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
