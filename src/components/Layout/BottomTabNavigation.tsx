import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import Dashboard from '../../pages/Dashboard';
import MealPlanner from '../../pages/MealPlanner';
import FoodLogger from '../../pages/FoodLogger';
import Recipes from '../../pages/Recipes';
import GroceryList from '../../pages/GroceryList';
import Profile from '../../pages/Profile';

const Tab = createBottomTabNavigator();

const screenOptions = ({ route }: { route: any }) => ({
  tabBarIcon: ({ focused, color, size }: { focused: boolean, color: string, size: number }) => {
    let iconName: string = '';

    if (route.name === 'Dashboard') {
      iconName = focused ? 'home' : 'home-outline';
    } else if (route.name === 'Planner') {
      iconName = focused ? 'calendar' : 'calendar-outline';
    } else if (route.name === 'Log Food') {
      iconName = focused ? 'add-circle' : 'add-circle-outline';
    } else if (route.name === 'Recipes') {
      iconName = focused ? 'book' : 'book-outline';
    } else if (route.name === 'Grocery') {
      iconName = focused ? 'cart' : 'cart-outline';
    } else if (route.name === 'Profile') {
      iconName = focused ? 'person' : 'person-outline';
    }

    return <Ionicons name={iconName as any} size={size} color={color} />;
  },
  tabBarActiveTintColor: '#4F46E5', // primary-500
  tabBarInactiveTintColor: '#9CA3AF', // gray-400
  tabBarStyle: {
    backgroundColor: '#111827', // gray-900
    borderTopColor: '#374151', // gray-700
  },
  headerShown: false,
});

export const BottomTabNavigation = () => {
  return (
    <Tab.Navigator screenOptions={screenOptions}>
      <Tab.Screen name="Dashboard" component={Dashboard} />
      <Tab.Screen name="Planner" component={MealPlanner} />
      <Tab.Screen name="Log Food" component={FoodLogger} />
      <Tab.Screen name="Recipes" component={Recipes} />
      <Tab.Screen name="Grocery" component={GroceryList} />
      <Tab.Screen name="Profile" component={Profile} />
    </Tab.Navigator>
  );
};
