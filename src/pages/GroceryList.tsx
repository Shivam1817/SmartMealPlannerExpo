import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Card } from '../components/UI/Card';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { GroceryItem } from '../types';

const mockGroceryItems: GroceryItem[] = [
  { id: '1', name: 'Bananas', quantity: '6 pieces', category: 'Produce', checked: false },
  { id: '2', name: 'Spinach', quantity: '1 bag', category: 'Produce', checked: true },
  { id: '3', name: 'Chicken Breast', quantity: '2 lbs', category: 'Meat & Seafood', checked: false },
  { id: '4', name: 'Greek Yogurt', quantity: '32 oz', category: 'Dairy & Eggs', checked: false },
  { id: '5', name: 'Quinoa', quantity: '1 bag', category: 'Pantry', checked: false },
];

const GroceryList = () => {
  const [groceryItems, setGroceryItems] = useLocalStorage<GroceryItem[]>('groceryItems', mockGroceryItems);
  const [newItem, setNewItem] = useState('');

  const toggleItem = (id: string) => {
    setGroceryItems(items =>
      items.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const addItem = () => {
    if (!newItem.trim()) return;
    
    const item: GroceryItem = {
      id: Date.now().toString(),
      name: newItem,
      quantity: '1',
      category: 'Other',
      checked: false,
    };
    
    setGroceryItems([...groceryItems, item]);
    setNewItem('');
  };

  const clearCheckedItems = () => {
    setGroceryItems(items => items.filter(item => !item.checked));
  };

  const checkedCount = groceryItems.filter(item => item.checked).length;
  const totalCount = groceryItems.length;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTitleContainer}>
          <Icon name="cart-outline" size={24} color="#4F46E5" />
          <Text style={styles.headerTitle}>Grocery List</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          {checkedCount}/{totalCount} done
        </Text>
      </View>

      <View style={styles.progressBarContainer}>
        <View
          style={[styles.progressBar, { width: `${totalCount > 0 ? (checkedCount / totalCount) * 100 : 0}%` }]}
        />
      </View>

      <TouchableOpacity onPress={clearCheckedItems} style={styles.clearButton}>
        <Icon name="checkmark-done-outline" size={18} color="#EF4444" />
        <Text style={styles.clearButtonText}>Clear Checked</Text>
      </TouchableOpacity>

      <Card>
        <View style={styles.addItemContainer}>
          <TextInput
            placeholder="Add new item..."
            value={newItem}
            onChangeText={setNewItem}
            onSubmitEditing={addItem}
            style={styles.input}
            placeholderTextColor="#9CA3AF"
          />
          <TouchableOpacity onPress={addItem} style={styles.addButton}>
            <Icon name="add" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </Card>

      {groceryItems.map(item => (
        <TouchableOpacity key={item.id} onPress={() => toggleItem(item.id)}>
          <Card style={[styles.itemCard, item.checked && styles.itemCheckedCard]}>
            <View style={styles.itemContainer}>
              <Icon 
                name={item.checked ? 'checkbox' : 'square-outline'} 
                size={24} 
                color={item.checked ? '#4F46E5' : '#9CA3AF'} 
              />
              <View style={styles.itemTextContainer}>
                <Text style={[styles.itemName, item.checked && styles.itemCheckedText]}>
                  {item.name}
                </Text>
                <Text style={styles.itemQuantity}>{item.quantity}</Text>
              </View>
            </View>
          </Card>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  headerTitleContainer: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  headerSubtitle: { fontSize: 14, color: '#9CA3AF' },
  progressBarContainer: { width: '100%', backgroundColor: '#374151', borderRadius: 9999, height: 8, marginBottom: 16 },
  progressBar: { height: 8, backgroundColor: '#4F46E5', borderRadius: 9999 },
  clearButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, padding: 12, backgroundColor: '#1F2937', borderRadius: 8, marginBottom: 16 },
  clearButtonText: { color: 'white', fontSize: 14, fontWeight: '500' },
  addItemContainer: { flexDirection: 'row', gap: 8 },
  input: { flex: 1, padding: 12, backgroundColor: '#374151', borderRadius: 8, color: 'white' },
  addButton: { padding: 12, backgroundColor: '#4F46E5', borderRadius: 8, justifyContent: 'center' },
  itemCard: { marginBottom: 8 },
  itemCheckedCard: { backgroundColor: '#374151' },
  itemContainer: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  itemTextContainer: { flex: 1 },
  itemName: { color: 'white', fontWeight: '500' },
  itemCheckedText: { textDecorationLine: 'line-through', color: '#9CA3AF' },
  itemQuantity: { color: '#9CA3AF', fontSize: 12 },
});

export default GroceryList;
