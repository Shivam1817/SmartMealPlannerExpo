import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { Card } from '../components/UI/Card';
import { ProgressBar } from '../components/UI/ProgressBar';
import { mockUser, generateMockTips } from '../data/mockData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { LoggedFood } from '../types';

const Dashboard = ({ navigation }: { navigation: any }) => {
  const [loggedFoods] = useLocalStorage<LoggedFood[]>('loggedFoods', []);
  const [dailyTip, setDailyTip] = useState<string>('');

  const today = new Date().toDateString();
  const todaysFoods = loggedFoods.filter(food => 
    new Date(food.loggedAt).toDateString() === today
  );

  const totalCalories = todaysFoods.reduce((sum, food) => 
    sum + (food.calories * food.quantity), 0
  );
  
  const totalProtein = todaysFoods.reduce((sum, food) => 
    sum + (food.protein * food.quantity), 0
  );
  
  const totalCarbs = todaysFoods.reduce((sum, food) => 
    sum + (food.carbs * food.quantity), 0
  );
  
  const totalFat = todaysFoods.reduce((sum, food) => 
    sum + (food.fat * food.quantity), 0
  );

  useEffect(() => {
    const tips = generateMockTips();
    const randomTip = tips[Math.floor(Math.random() * tips.length)];
    setDailyTip(randomTip);
  }, []);

  const todaysMeals = [
    { name: 'Overnight Oats with Berries', time: '8:00 AM', calories: 320, type: 'Breakfast' },
    { name: 'Vegetarian Buddha Bowl', time: '12:30 PM', calories: 450, type: 'Lunch' },
    { name: 'Greek Yogurt & Almonds', time: '3:00 PM', calories: 180, type: 'Snack' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Good morning!</Text>
          <Text style={styles.headerSubtitle}>{mockUser.name}</Text>
        </View>
        <View style={styles.calorieGoalContainer}>
          <Icon name="flag-outline" color="#4F46E5" size={20} />
          <Text style={styles.calorieGoalText}>
            {mockUser.dailyCalorieGoal} cal goal
          </Text>
        </View>
      </View>

      {/* Calorie Summary */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Today's Progress</Text>
          <Icon name="trending-up" color="#4F46E5" size={20} />
        </View>
        
        <View style={styles.progressContainer}>
          <ProgressBar
            current={totalCalories}
            target={mockUser.dailyCalorieGoal}
            label="Calories"
            color="#4F46E5"
          />
          
          <View style={styles.macrosContainer}>
            <ProgressBar
              current={totalProtein}
              target={150}
              label="Protein"
              color="#3B82F6"
            />
            <ProgressBar
              current={totalCarbs}
              target={250}
              label="Carbs"
              color="#F59E0B"
            />
            <ProgressBar
              current={totalFat}
              target={67}
              label="Fat"
              color="#8B5CF6"
            />
          </View>
        </View>
      </Card>

      {/* Quick Add Button */}
      <Card onPress={() => navigation.navigate('Log Food')}>
        <View style={styles.quickAddContainer}>
          <Icon name="add-circle-outline" color="#4F46E5" size={24} />
          <Text style={styles.quickAddText}>Log Food</Text>
        </View>
      </Card>

      {/* Today's Meals */}
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Today's Meals</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Planner')}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>
        
        <View>
          {todaysMeals.map((meal, index) => (
            <View key={index} style={styles.mealItem}>
              <View>
                <Text style={styles.mealName}>{meal.name}</Text>
                <Text style={styles.mealDetails}>{meal.type} • {meal.time}</Text>
              </View>
              <Text style={styles.mealCalories}>{meal.calories} cal</Text>
            </View>
          ))}
        </View>
      </Card>

      {/* Daily Tip */}
      <Card>
        <View style={styles.tipContainer}>
          <Icon name="bulb-outline" color="#F59E0B" size={20} style={{marginTop: 4}}/>
          <View style={{flex: 1}}>
            <Text style={styles.tipTitle}>Daily Tip</Text>
            <Text style={styles.tipText}>{dailyTip}</Text>
          </View>
        </View>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#111827',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    color: '#9CA3AF',
  },
  calorieGoalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calorieGoalText: {
    marginLeft: 8,
    color: '#D1D5DB',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  progressContainer: {
    gap: 16,
  },
  macrosContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 16,
  },
  quickAddContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    gap: 12,
  },
  quickAddText: {
    fontSize: 18,
    fontWeight: '500',
    color: 'white',
  },
  viewAllText: {
    color: '#4F46E5',
    fontSize: 14,
    fontWeight: '500',
  },
  mealItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#374151',
  },
  mealName: {
    fontWeight: '500',
    color: 'white',
  },
  mealDetails: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  mealCalories: {
    fontSize: 14,
    color: '#D1D5DB',
  },
  tipContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  tipTitle: {
    fontWeight: '500',
    color: 'white',
    marginBottom: 8,
  },
  tipText: {
    color: '#D1D5DB',
    fontSize: 14,
    lineHeight: 20,
  },
});

export default Dashboard;
