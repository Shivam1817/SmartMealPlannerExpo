import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Card } from '../components/UI/Card';
import { mockRecipes } from '../data/mockData';

const MealPlanner = () => {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  
  const startOfWeek = new Date(currentWeek);
  startOfWeek.setDate(currentWeek.getDate() - currentWeek.getDay());
  
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const day = new Date(startOfWeek);
    day.setDate(startOfWeek.getDate() + i);
    return day;
  });

  const mealPlan = {
    Monday: { breakfast: mockRecipes[2], lunch: mockRecipes[0], dinner: mockRecipes[1] },
    Tuesday: { breakfast: mockRecipes[2], lunch: mockRecipes[1], dinner: mockRecipes[0] },
    Wednesday: { breakfast: mockRecipes[2], lunch: mockRecipes[0], dinner: mockRecipes[1] },
    Thursday: { breakfast: mockRecipes[2], lunch: mockRecipes[1], dinner: mockRecipes[0] },
    Friday: { breakfast: mockRecipes[2], lunch: mockRecipes[0], dinner: mockRecipes[1] },
    Saturday: { breakfast: mockRecipes[2], lunch: mockRecipes[1], dinner: mockRecipes[0] },
    Sunday: { breakfast: mockRecipes[2], lunch: mockRecipes[0], dinner: mockRecipes[1] },
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newWeek = new Date(currentWeek);
    newWeek.setDate(currentWeek.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentWeek(newWeek);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meal Planner</Text>
        <Icon name="calendar-outline" size={24} color="#4F46E5" />
      </View>

      <Card>
        <View style={styles.weekNav}>
          <TouchableOpacity onPress={() => navigateWeek('prev')} style={styles.navButton}>
            <Icon name="chevron-back" size={20} color="#9CA3AF" />
          </TouchableOpacity>
          <Text style={styles.weekText}>
            {startOfWeek.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })} - {weekDays[6].toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
          </Text>
          <TouchableOpacity onPress={() => navigateWeek('next')} style={styles.navButton}>
            <Icon name="chevron-forward" size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>
      </Card>

      {weekDays.map((day, index) => {
        const dayName = day.toLocaleDateString('en-US', { weekday: 'long' });
        const dayMeals = mealPlan[dayName as keyof typeof mealPlan];
        const isToday = day.toDateString() === new Date().toDateString();
        
        return (
          <Card key={index} style={[styles.dayCard, isToday && styles.todayCard]}>
            <View style={styles.dayHeader}>
              <View>
                <Text style={[styles.dayName, isToday && styles.todayText]}>{dayName}</Text>
                <Text style={styles.dayDate}>{day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Text>
              </View>
              <TouchableOpacity style={styles.addButton}>
                <Icon name="add" size={16} color="#9CA3AF" />
              </TouchableOpacity>
            </View>
            
            {['breakfast', 'lunch', 'dinner'].map((meal) => {
              const recipe = dayMeals?.[meal as keyof typeof dayMeals];
              return (
                <View key={meal} style={styles.mealRow}>
                  <View style={{flex: 1}}>
                    <Text style={styles.mealType}>{meal}</Text>
                    <Text style={styles.recipeName}>{recipe ? recipe.name : 'Not planned'}</Text>
                  </View>
                  {recipe && <Text style={styles.recipeCals}>{recipe.nutrition.calories} cal</Text>}
                </View>
              );
            })}
          </Card>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111827', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  weekNav: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  navButton: { padding: 8 },
  weekText: { color: 'white', fontWeight: '600' },
  dayCard: { marginBottom: 16 },
  todayCard: { borderColor: '#4F46E5' },
  dayHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  dayName: { fontWeight: '600', color: 'white' },
  todayText: { color: '#4F46E5' },
  dayDate: { color: '#9CA3AF', fontSize: 12 },
  addButton: { padding: 4 },
  mealRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 4 },
  mealType: { textTransform: 'uppercase', color: '#9CA3AF', fontSize: 10, letterSpacing: 0.5 },
  recipeName: { color: 'white', fontSize: 14, fontWeight: '500' },
  recipeCals: { color: '#9CA3AF', fontSize: 12 },
});

export default MealPlanner;
