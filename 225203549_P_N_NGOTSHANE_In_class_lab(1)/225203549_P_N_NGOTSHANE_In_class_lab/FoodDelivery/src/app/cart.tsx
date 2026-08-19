import { Alert, Button, FlatList, Image, StyleSheet, Text, View } from "react-native";
import { useRouter } from "expo-router";
import { useCart } from "../context/CartContext";

export default function Cart() {
  const router = useRouter();
  const { cartItems, removeFromCart, total } = useCart();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shopping Cart</Text>

      {cartItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.empty}>Your cart is empty.</Text>
          <Button title="Browse Menu" onPress={() => router.replace("/")} />
        </View>
      ) : (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Image source={{ uri: item.image }} style={styles.image} />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.price}>R{item.price.toFixed(2)}</Text>
                  <Button
                    title="Remove"
                    onPress={() => removeFromCart(item.id)}
                  />
                </View>
              </View>
            )}
          />

          <View style={styles.totalBox}>
            <Text style={styles.total}>Total: R{total.toFixed(2)}</Text>
            <Button
              title="Continue to User Details"
              onPress={() => router.push("/details")}
            />
          </View>
        </>
      )}

      <View style={styles.menuButton}>
        <Button title="Back to Menu" onPress={() => router.replace("/")} />
      </View>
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
    marginBottom: 18,
  },
  list: {
    paddingBottom: 12,
  },
  item: {
    flexDirection: "row",
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    alignItems: "center",
  },
  image: {
    width: 90,
    height: 90,
    borderRadius: 8,
    marginRight: 12,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 19,
    fontWeight: "bold",
  },
  price: {
    fontSize: 16,
    marginBottom: 8,
  },
  totalBox: {
    borderTopWidth: 1,
    paddingTop: 12,
    marginTop: 5,
  },
  total: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  empty: {
    fontSize: 18,
    marginBottom: 15,
  },
  menuButton: {
    marginTop: 10,
  },
});
