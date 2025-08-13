import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image, FlatList } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Card } from '../components/UI/Card';
import { CustomModal } from '../components/UI/Modal';
import { mockRecipes } from '../data/mockData';
import { Recipe } from '../types';

const Recipes = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string>('all');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  
  const filters = ['all', 'breakfast', 'lunch', 'dinner', 'vegetarian', 'healthy', 'easy'];
  
  const filteredRecipes = mockRecipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || recipe.tags.includes(selectedFilter);
    return matchesSearch && matchesFilter;
  });

  const renderRecipeCard = ({ item }: { item: Recipe }) => (
    <Card onPress={() => setSelectedRecipe(item)}>
      <View style={styles.recipeCard}>
        <Image source={{ uri: item.imageUrl }} style={styles.recipeImage} />
        <View style={styles.recipeInfo}>
          <Text style={styles.recipeName}>{item.name}</Text>
          <Text style={styles.recipeDescription} numberOfLines={2}>{item.description}</Text>
          <View style={styles.recipeMeta}>
            <Icon name="time-outline" size={12} color="#9CA3AF" />
            <Text style={styles.metaText}>{item.prepTime + item.cookTime} min</Text>
            <Icon name="people-outline" size={12} color="#9CA3AF" />
            <Text style={styles.metaText}>{item.servings} servings</Text>
          </View>
        </View>
      </View>
    </Card>
  );

  return (
    <View style={{flex: 1, backgroundColor: '#111827'}}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Recipes</Text>
        <TouchableOpacity style={styles.addButton}>
          <Icon name="add" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <Icon name="search" style={styles.searchIcon} size={20} />
        <TextInput
          placeholder="Search recipes..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={styles.searchInput}
          placeholderTextColor="#9CA3AF"
        />
      </View>

      <View style={{height: 50}}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersContainer}>
          {filters.map((filter) => (
            <TouchableOpacity
              key={filter}
              onPress={() => setSelectedFilter(filter)}
              style={[styles.filterButton, selectedFilter === filter && styles.activeFilter]}
            >
              <Text style={styles.filterText}>{filter.charAt(0).toUpperCase() + filter.slice(1)}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <FlatList
        data={filteredRecipes}
        renderItem={renderRecipeCard}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContainer}
      />

      <CustomModal
        isOpen={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        title={selectedRecipe?.name || ''}
      >
        {selectedRecipe && (
          <ScrollView>
            <Image source={{ uri: selectedRecipe.imageUrl }} style={styles.modalImage} />
            <Text style={styles.modalDescription}>{selectedRecipe.description}</Text>
            {/* Other details */}
          </ScrollView>
        )}
      </CustomModal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  addButton: { padding: 8, backgroundColor: '#4F46E5', borderRadius: 8 },
  searchContainer: { position: 'relative', paddingHorizontal: 16, marginBottom: 8 },
  searchIcon: { position: 'absolute', left: 28, top: 14, color: '#9CA3AF', zIndex: 1 },
  searchInput: { width: '100%', paddingLeft: 40, paddingRight: 16, paddingTop: 12, paddingBottom: 12, backgroundColor: '#1F2937', borderWidth: 1, borderColor: '#374151', borderRadius: 8, color: 'white' },
  filtersContainer: { paddingHorizontal: 16, gap: 8, alignItems: 'center' },
  filterButton: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 9999, backgroundColor: '#374151' },
  activeFilter: { backgroundColor: '#4F46E5' },
  filterText: { color: 'white' },
  listContainer: { paddingHorizontal: 16, paddingTop: 16 },
  recipeCard: { flexDirection: 'row', gap: 12 },
  recipeImage: { width: 80, height: 80, borderRadius: 8 },
  recipeInfo: { flex: 1 },
  recipeName: { color: 'white', fontWeight: '600', marginBottom: 4 },
  recipeDescription: { color: '#9CA3AF', fontSize: 12, marginBottom: 8 },
  recipeMeta: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaText: { color: '#9CA3AF', fontSize: 10, marginRight: 8 },
  modalImage: { width: '100%', height: 200, borderRadius: 8, marginBottom: 16 },
  modalDescription: { color: '#D1D5DB', marginBottom: 16 },
});

export default Recipes;
