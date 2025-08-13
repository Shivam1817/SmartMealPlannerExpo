import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { BottomTabNavigation } from './src/components/Layout/BottomTabNavigation';
import { SafeAreaView, StatusBar } from 'react-native';

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#111827' }}>
      <StatusBar barStyle="light-content" />
      <NavigationContainer>
        <BottomTabNavigation />
      </NavigationContainer>
    </SafeAreaView>
  );
};

export default App;
