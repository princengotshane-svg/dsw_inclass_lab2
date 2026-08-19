import { useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { FoodItem, useCart } from "../context/CartContext";

const foods: FoodItem[] = [
  {
    id: "1",
    name: "Burger",
    price: 50,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
  },
  {
    id: "2",
    name: "Pizza",
    price: 80,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500",
  },
  {
    id: "3",
    name: "Fries",
    price: 30,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
  },
  {
    id: "4",
    name: "Chicken",
    price: 70,
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500",
  },
];

export default function Menu() {
  const router = useRouter();
  const { addToCart, cartItems } = useCart();
  const [lastAdded, setLastAdded] = useState("");

  function handleAddToCart(item: FoodItem) {
    addToCart(item);
    setLastAdded(item.name);
    Alert.alert("Added to cart", `${item.name} was added to your cart.`);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Food Menu</Text>
      <Text style={styles.subtitle}>Choose your favourite meal</Text>

      <FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.food}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
            <Button
              title="Add to Cart"
              onPress={() => handleAddToCart(item)}
            />
          </View>
        )}
      />

      <Text style={styles.cartCount}>
        Items in cart: {cartItems.length}
        {lastAdded ? ` • Last added: ${lastAdded}` : ""}
      </Text>

      <Button title="Go to Cart" onPress={() => router.push("/cart")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 12,
  },
  list: {
    paddingBottom: 12,
  },
  food: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  image: {
    width: "100%",
    height: 140,
    borderRadius: 8,
    marginBottom: 8,
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
  },
  price: {
    fontSize: 17,
    marginBottom: 8,
  },
  cartCount: {
    marginBottom: 10,
    fontWeight: "600",
  },
});
