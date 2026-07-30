import React, {useState} from 'react';
import {SafeAreaView, ScrollView, StyleSheet} from 'react-native';
import CategoryTabs from '../../components/Practice/CategoryTabs';
import PoseList from '../../components/Practice/PoseList';
import PracticeHeader from '../../components/Practice/PracticeHeader';
import SearchBar from '../../components/Practice/SearchBar';

const PracticeScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <PracticeHeader />
        <SearchBar />
        <CategoryTabs
         selectedCategory={selectedCategory}
         onSelectCategory={setSelectedCategory}
        />
        <PoseList
          selectedCategory={selectedCategory}
        />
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