import React from 'react';
import {SafeAreaView, ScrollView, StyleSheet} from 'react-native';
import CategoryTabs from '../../components/Practice/CategoryTabs';

import PracticeHeader from '../../components/Practice/PracticeHeader';
import SearchBar from '../../components/Practice/SearchBar';

const PracticeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <PracticeHeader />
        <SearchBar />
        <CategoryTabs />
      </ScrollView>
    </SafeAreaView>
  );
};

export default PracticeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAF8',
  },
});