import React from 'react';
import {View, TextInput, StyleSheet} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

const SearchBar = () => {
  return (
    <View style={styles.container}>
      <Ionicons
        name="search-outline"
        size={22}
        color="#888"
      />

      <TextInput
        placeholder="Search yoga poses..."
        placeholderTextColor="#999"
        style={styles.input}
      />
    </View>
  );
};

export default SearchBar;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginTop: 10,
    paddingHorizontal: 15,
    height: 55,

    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#fff',

    borderRadius: 18,

    elevation: 3,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },

  input: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
    color: '#222',
  },
});