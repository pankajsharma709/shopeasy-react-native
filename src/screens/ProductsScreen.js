import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList } from "react-native";
import ProductCard from "../components/ProductCard";
import { getRequest } from "../services/apiMethods";

export default function ProductsScreen() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async () => {
    try {
      const res = await getRequest("/products");

      // Normalize data
      const cleanedData = res.products.map((item) => ({
        id: item.id,
        title: item.title,
        description: item.description,
        price: item.price,
        image: item.thumbnail,
        rating: item.rating,
      }));

      setProducts(cleanedData);
    } catch (err) {
      console.log("Error fetching products", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <FlatList
      data={products}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => <ProductCard product={item} />}
    />
  );
}
