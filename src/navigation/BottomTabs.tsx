import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import Ionicons from '@react-native-vector-icons/ionicons';

import HomeScreen from '../screens/Home/HomeScreen';
import PracticeScreen from '../screens/Practice/PracticeScreen';
import LibraryScreen from '../screens/Library/LibraryScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';

const Tab = createBottomTabNavigator();

const BottomTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,

        tabBarActiveTintColor: '#2DBE60',
        tabBarInactiveTintColor: '#999',

        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },

        tabBarIcon: ({color, size}) => {
          let iconName: any;

          switch (route.name) {
            case 'Home':
              iconName = 'home-outline';
              break;

            case 'Practice':
              iconName = 'play-circle-outline';
              break;

            case 'Library':
              iconName = 'book-outline';
              break;

            case 'Profile':
              iconName = 'person-outline';
              break;
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}>

      <Tab.Screen
        name="Home"
        component={HomeScreen}
      />

      <Tab.Screen
        name="Practice"
        component={PracticeScreen}
      />

      <Tab.Screen
        name="Library"
        component={LibraryScreen}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
      />

    </Tab.Navigator>
  );
};

export default BottomTabs;