import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
} from 'react-native';

import HomeHeader from '../../components/Home/HomeHeader';
import HeroBanner from '../../components/Home/HeroBanner';
import QuickActionGrid from '../../components/Home/QuickActionGrid';

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}>

        <HomeHeader />

        <HeroBanner />

        <QuickActionGrid />

      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAF8',
    paddingHorizontal: 20,
  },

  content: {
    paddingBottom: 30,
  },
});