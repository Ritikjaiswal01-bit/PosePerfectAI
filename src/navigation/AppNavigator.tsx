import React from 'react';
import PoseDetailScreen from '../screens/PoseDetail/PoseDetailScreen';
import BottomTabs from './BottomTabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CameraScreen from '../screens/Camera/CameraScreen';
import WelcomeScreen from '../screens/Welcome/WelcomeScreen';
import HomeScreen from '../screens/Home/HomeScreen';

export type RootStackParamList = {
  Welcome: undefined;
  Main: undefined;

  PoseDetail: {
    pose: any;
  };

  Camera: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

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

      <Stack.Screen
      name="PoseDetail"
       component={PoseDetailScreen}
      />

      <Stack.Screen
       name="Camera"
     component={CameraScreen}
      />

      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;