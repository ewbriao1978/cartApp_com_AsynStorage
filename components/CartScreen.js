import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useCart } from '../contexts/CartContext';

export default function CartScreen() {
  const { cart, removeFromCart, updateQuantity, clearCart, cartTotal } = useCart();

  return (
    <View style={styles.container}>
      {cart.length === 0 ? (
        <Text style={styles.emptyText}>Seu carrinho está vazio 😢</Text>
      ) : (
        <>
          <FlatList
            data={cart}
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.cartItem}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>
                    R$ {(item.price * item.quantity).toFixed(2)}
                  </Text>
                </View>

                <View style={styles.quantityContainer}>
                  <TouchableOpacity 
                    style={styles.qtyButton}
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Text style={styles.qtyText}>-</Text>
                  </TouchableOpacity>
                  
                  <Text style={styles.quantity}>{item.quantity}</Text>
                  
                  <TouchableOpacity 
                    style={styles.qtyButton}
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Text style={styles.qtyText}>+</Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity 
                  style={styles.removeButton}
                  onPress={() => removeFromCart(item.id)}
                >
                  <Text style={styles.removeText}>Remover</Text>
                </TouchableOpacity>
              </View>
            )}
          />

          <View style={styles.totalContainer}>
            <Text style={styles.totalText}>Total: R$ {cartTotal.toFixed(2)}</Text>
            <TouchableOpacity style={styles.clearButton} onPress={clearCart}>
              <Text style={styles.clearButtonText}>Limpar Carrinho</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  emptyText: { fontSize: 18, textAlign: 'center', marginTop: 50, color: '#666' },
  cartItem: { 
    backgroundColor: 'white', 
    padding: 16, 
    marginBottom: 12, 
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: '600' },
  itemPrice: { fontSize: 15, color: '#0066cc', marginTop: 4 },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 12 },
  qtyButton: { 
    backgroundColor: '#ddd', 
    width: 30, 
    height: 30, 
    alignItems: 'center', 
    justifyContent: 'center',
    borderRadius: 4
  },
  quantity: { marginHorizontal: 12, fontSize: 16, fontWeight: 'bold' },
  removeButton: { padding: 8 },
  removeText: { color: 'red', fontWeight: '600' },
  totalContainer: { marginTop: 20, borderTopWidth: 1, borderTopColor: '#ddd', paddingTop: 16 },
  totalText: { fontSize: 20, fontWeight: 'bold', textAlign: 'center' },
  clearButton: { 
    backgroundColor: '#dc3545', 
    padding: 14, 
    borderRadius: 8, 
    marginTop: 12 
  },
  clearButtonText: { color: 'white', textAlign: 'center', fontWeight: 'bold' },
});