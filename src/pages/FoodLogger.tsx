import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Card } from '../components/UI/Card';
import { CustomModal } from '../components/UI/Modal';
import { mockFoods } from '../data/mockData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { Food, LoggedFood } from '../types';

const FoodLogger = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [quantity, setQuantity] = useState('1');
  const [loggedFoods, setLoggedFoods] = useLocalStorage<LoggedFood[]>('loggedFoods', []);
  
  const filteredFoods = mockFoods.filter(food =>
    food.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const recentFoods = loggedFoods
    .slice(-5)
    .map(logged => mockFoods.find(food => food.id === logged.id))
    .filter(Boolean) as Food[];

  const logFood = () => {
    if (!selectedFood) return;
    
    const newLoggedFood: LoggedFood = {
      ...selectedFood,
      quantity: parseFloat(quantity),
      unit: 'serving',
      loggedAt: new Date(),
    };
    
    setLoggedFoods([...loggedFoods, newLoggedFood]);
    setSelectedFood(null);
    setQuantity('1');
  };

  const scanBarcode = () => {
    // Placeholder for barcode scanning functionality
  };

  const renderFoodItem = ({ item }: { item: Food }) => (
    <TouchableOpacity
      style={styles.foodItem}
      onPress={() => setSelectedFood(item)}
    >
      <View>
        <Text style={styles.foodName}>{item.name}</Text>
        <Text style={styles.foodDetails}>{item.calories} cal per serving</Text>
      </View>
      <Icon name="add" size={16} color="#9CA3AF" />
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Food Logger</Text>
        <TouchableOpacity onPress={scanBarcode} style={styles.scanButton}>
          <Icon name="scan" color="white" size={20} />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="search" style={styles.searchIcon} size={20} />
        <TextInput
          placeholder="Search foods..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
          placeholderTextColor="#9CA3AF"
        />
      </View>

      {recentFoods.length > 0 && (
        <Card>
          <View style={styles.recentHeader}>
            <Icon name="time-outline" color="#9CA3AF" size={16} />
            <Text style={styles.recentTitle}>Recent</Text>
          </View>
          <FlatList
            data={recentFoods}
            renderItem={renderFoodItem}
            keyExtractor={item => item.id}
          />
        </Card>
      )}

      {searchQuery && (
        <Card>
          <Text style={styles.resultsTitle}>Search Results</Text>
          {filteredFoods.length > 0 ? (
            <FlatList
              data={filteredFoods}
              renderItem={renderFoodItem}
              keyExtractor={item => item.id}
            />
          ) : (
            <Text style={styles.noResults}>No foods found</Text>
          )}
        </Card>
      )}

      <Card>
        <Text style={styles.resultsTitle}>Today's Log</Text>
        {loggedFoods
          .filter(food => new Date(food.loggedAt).toDateString() === new Date().toDateString())
          .map((food, index) => (
            <View key={index} style={styles.loggedFoodItem}>
              <View>
                <Text style={styles.foodName}>{food.name}</Text>
                <Text style={styles.foodDetails}>
                  {food.quantity} serving • {(food.calories * food.quantity).toFixed(0)} cal
                </Text>
              </View>
              <Text style={styles.logTime}>
                {new Date(food.loggedAt).toLocaleTimeString('en-US', { 
                  hour: 'numeric', 
                  minute: '2-digit' 
                })}
              </Text>
            </View>
          ))}
        {loggedFoods.filter(food => new Date(food.loggedAt).toDateString() === new Date().toDateString()).length === 0 && (
          <Text style={styles.noResults}>No foods logged today</Text>
        )}
      </Card>

      <CustomModal
        isOpen={!!selectedFood}
        onClose={() => setSelectedFood(null)}
        title="Add Food"
      >
        {selectedFood && (
          <View>
            <Text style={styles.modalFoodName}>{selectedFood.name}</Text>
            {/* Details */}
            <Text style={styles.modalLabel}>Quantity</Text>
            <TextInput
              value={quantity}
              onChangeText={setQuantity}
              style={styles.modalInput}
              keyboardType="numeric"
            />
            <TouchableOpacity style={styles.logButton} onPress={logFood}>
              <Text style={styles.logButtonText}>Log Food</Text>
            </TouchableOpacity>
          </View>
        )}
      </CustomModal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  scanButton: { padding: 8, backgroundColor: '#4F46E5', borderRadius: 8 },
  searchContainer: { position: 'relative', marginBottom: 24 },
  searchIcon: { position: 'absolute', left: 12, top: 14, color: '#9CA3AF' },
  searchInput: { width: '100%', paddingLeft: 40, paddingRight: 16, paddingTop: 12, paddingBottom: 12, backgroundColor: '#1F2937', borderWidth: 1, borderColor: '#374151', borderRadius: 8, color: 'white' },
  recentHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  recentTitle: { fontWeight: '600', color: 'white' },
  foodItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 8, borderRadius: 8 },
  foodName: { fontWeight: '500', color: 'white' },
  foodDetails: { fontSize: 14, color: '#9CA3AF' },
  resultsTitle: { fontWeight: '600', color: 'white', marginBottom: 12 },
  noResults: { color: '#9CA3AF', textAlign: 'center', paddingVertical: 16 },
  loggedFoodItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#374151' },
  logTime: { fontSize: 14, color: '#D1D5DB' },
  modalFoodName: { fontSize: 18, fontWeight: '600', color: 'white', marginBottom: 16 },
  modalLabel: { color: '#D1D5DB', marginBottom: 8 },
  modalInput: { backgroundColor: '#374151', color: 'white', borderRadius: 8, padding: 12, marginBottom: 16 },
  logButton: { backgroundColor: '#4F46E5', padding: 16, borderRadius: 8, alignItems: 'center' },
  logButtonText: { color: 'white', fontWeight: '600' },
});

export default FoodLogger;
