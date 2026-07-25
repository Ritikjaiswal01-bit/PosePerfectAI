import React from 'react';
import BottomTabs from './BottomTabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from '../screens/Welcome/WelcomeScreen';
import HomeScreen from '../screens/Home/HomeScreen';

const Stack = createNativeStackNavigator();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Welcome"
        screenOptions={{ headerShown: false }}>

        <Stack.Screen
          name="Welcome"
          component={WelcomeScreen}
        />

       <Stack.Screen
       name="Main"
       component={BottomTabs}
/>

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;