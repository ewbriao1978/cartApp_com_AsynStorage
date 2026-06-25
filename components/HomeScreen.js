import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useCart } from '../contexts/CartContext';

const products = [
  { id: 1, name: 'Camiseta Básica', price: 49.90 },
  { id: 2, name: 'Calça Jeans', price: 129.90 },
  { id: 3, name: 'Tênis Esportivo', price: 199.90 },
  { id: 4, name: 'Boné', price: 39.90 },
];

export default function HomeScreen({ navigation }) {
  const { addToCart, cartCount } = useCart();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Nossos Produtos</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
          <Text style={styles.cartIcon}>🛒 ({cartCount})</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={products}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.productCard}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>R$ {item.price.toFixed(2)}</Text>
            
            <TouchableOpacity 
              style={styles.addButton}
              onPress={() => {
                addToCart(item);
                Alert.alert('Adicionado!', `${item.name} foi adicionado ao carrinho`);
              }}
            >
              <Text style={styles.addButtonText}>Adicionar ao Carrinho</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold' },
  cartIcon: { fontSize: 20 },
  productCard: { 
    backgroundColor: 'white', 
    padding: 16, 
    marginBottom: 12, 
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd'
  },
  productName: { fontSize: 18, fontWeight: '600' },
  productPrice: { fontSize: 16, color: '#0066cc', marginVertical: 8 },
  addButton: { 
    backgroundColor: '#28a745', 
    padding: 12, 
    borderRadius: 6, 
    alignItems: 'center',
    marginTop: 8
  },
  addButtonText: { color: 'white', fontWeight: 'bold' },
});