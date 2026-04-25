import { useContext } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { CartContext } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart, items } = useContext(CartContext);

  const cartItem = items.find((i) => i.id === product.id);

  return (
    <View style={styles.card}>
      {/* Product Image */}
      <Image
        source={{ uri: product.image }}
        style={styles.image}
        resizeMode="cover"
      />

      {/* Content */}
      <View style={styles.content}>
        {/* Title + Rating */}
        <View style={styles.row}>
          <Text style={styles.title} numberOfLines={1}>
            {product.title}
          </Text>
          <Text style={styles.rating}>⭐ {product.rating}</Text>
        </View>

        {/* Description */}
        <Text style={styles.desc} numberOfLines={2}>
          {product.description}
        </Text>

        {/* Price */}
        <Text style={styles.price}>₹ {product.price}</Text>

        {/* Button / Cart Info */}
        {!cartItem ? (
          <TouchableOpacity
            style={styles.btn}
            onPress={() => addToCart(product)}
          >
            <Text style={styles.btnText}>Add to Cart</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.inCart}>In Cart: {cartItem.qty}</Text>
        )}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginVertical: 10,
    overflow: "hidden",
    elevation: 3,
    flexDirection: "row",
  },

  image: {
    width: "40%",
    height: 200,
  },

  content: {
    padding: 12,
    paddingHorizontal: 15,
    flex: 1,
    justifyContent: "space-between",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    fontSize: 15,
    fontWeight: "bold",
    flex: 1,
    marginRight: 5,
  },

  rating: {
    fontSize: 12,
    color: "#444",
  },

  desc: {
    fontSize: 12,
    color: "#666",
    marginVertical: 5,
  },

  price: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 3,
  },

  btn: {
    backgroundColor: "#357df3",
    padding: 10,
    borderRadius: 6,
    marginTop: 10,
    width: "50%",
  },

  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "600",
  },

  inCart: {
    marginTop: 10,
    color: "green",
    fontWeight: "500",
  },
});
