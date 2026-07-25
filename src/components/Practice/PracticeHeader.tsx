import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

const PracticeHeader = () => {
  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <TouchableOpacity>
          <Ionicons
            name="menu-outline"
            size={26}
            color="#222"
          />
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons
            name="search-outline"
            size={24}
            color="#222"
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>
        Practice Yoga 🧘
      </Text>

      <Text style={styles.subtitle}>
        Choose a pose to begin AI posture analysis
      </Text>
    </View>
  );
};

export default PracticeHeader;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 18,
    backgroundColor: '#F7FAF8',
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111',
  },

  subtitle: {
    marginTop: 6,
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
  },
});