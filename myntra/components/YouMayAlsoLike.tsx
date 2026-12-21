import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { formatProduct, FormattedProduct } from "../utils/formatProduct";

const BASE_URL = "https://myntra-clone-wkhe.onrender.com";

const YouMayAlsoLike: React.FC = () => {
  const router = useRouter();

  const [products, setProducts] = useState<FormattedProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/products`);

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        if (Array.isArray(data)) {
          const formattedProducts = data
            .map((item) => formatProduct(item))
            .filter(
              (item): item is FormattedProduct => item !== null
            );

          setProducts(formattedProducts);
        }
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const displayProducts = products.slice(0, 6);

  const renderItem = ({ item }: { item: FormattedProduct }) => {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          router.push({
            pathname: "/product",
            params: {
              product: JSON.stringify(item),
            },
          })
        }
      >
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="cover"
        />

        <Text style={styles.brand}>
          {item.brand || "Unknown Brand"}
        </Text>

        <Text style={styles.name} numberOfLines={1}>
          {item.name}
        </Text>

        <Text style={styles.price}>
          ₹{item.price}
          {item.offer ? (
            <>
              {" "}
              <Text style={styles.originalPrice}>
                ₹{item.mrp}
              </Text>
              {" "}({item.offer}% OFF)
            </>
          ) : null}
        </Text>

        <Text style={styles.sizes}>
          Sizes:{" "}
          {item.sizes && item.sizes.length > 0
            ? item.sizes.join(", ")
            : "N/A"}
        </Text>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <ActivityIndicator
        size="large"
        color="#000"
        style={{ marginTop: 50 }}
      />
    );
  }

  if (displayProducts.length === 0) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>You May Also Like</Text>

      <FlatList
        horizontal
        data={displayProducts}
        renderItem={renderItem}
        keyExtractor={(item, index) =>
          item._id || item.id || index.toString()
        }
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginVertical: 10 },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    marginLeft: 10,
  },
  card: {
    width: 160,
    marginHorizontal: 5,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 10,
    marginBottom: 5,
  },
  brand: { fontSize: 12, color: "#555" },
  name: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
  price: {
    fontSize: 13,
    color: "#888",
    marginTop: 2,
    textAlign: "center",
  },
  originalPrice: {
    textDecorationLine: "line-through",
    color: "#777",
    fontSize: 12,
  },
  sizes: {
    fontSize: 12,
    color: "#555",
    marginTop: 2,
  },
});

export default YouMayAlsoLike;
