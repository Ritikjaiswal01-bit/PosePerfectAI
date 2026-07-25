import React, {useState} from 'react';
import {
  ScrollView,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

const categories = [
  'All',
  'Standing',
  'Balance',
  'Stretch',
  'Relax',
  'Advanced',
];

const CategoryTabs = () => {
  const [selected, setSelected] = useState('All');

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}>

      {categories.map(item => (
        <TouchableOpacity
          key={item}
          onPress={() => setSelected(item)}
          style={[
            styles.chip,
            selected === item && styles.activeChip,
          ]}>

          <Text
            style={[
              styles.text,
              selected === item && styles.activeText,
            ]}>
            {item}
          </Text>

        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default CategoryTabs;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 10,
  },

  chip: {
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 12,

    borderWidth: 1,
    borderColor: '#E5E5E5',
  },

  activeChip: {
    backgroundColor: '#2DBE60',
    borderColor: '#2DBE60',
  },

  text: {
    color: '#555',
    fontWeight: '600',
    fontSize: 14,
  },

  activeText: {
    color: '#fff',
  },
});