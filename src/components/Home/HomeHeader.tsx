import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

const HomeHeader = () => {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Ionicons name="menu-outline" size={30} color="#222" />

        <Ionicons
          name="notifications-outline"
          size={28}
          color="#222"
        />
      </View>

      <Text style={styles.title}>Good Morning 👋</Text>

      <Text style={styles.subtitle}>
        Ready to improve your pose today?
      </Text>
    </View>
  );
};

export default HomeHeader;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
    marginTop: 30,
    color: '#1D1D1D',
  },

  subtitle: {
    marginTop: 8,
    fontSize: 17,
    color: '#666',
  },
});