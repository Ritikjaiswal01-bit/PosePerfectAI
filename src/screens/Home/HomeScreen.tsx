import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.menu}>☰</Text>
        <Text style={styles.notification}>🔔</Text>
      </View>

      <Text style={styles.greeting}>Good Morning 👋</Text>
      <Text style={styles.subtitle}>
        Ready to improve your pose today?
      </Text>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAF8',
    paddingHorizontal: 20,
    paddingTop: 20,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  menu: {
    fontSize: 28,
  },

  notification: {
    fontSize: 24,
  },

  greeting: {
    fontSize: 32,
    fontWeight: '700',
    color: '#222',
    marginTop: 25,
  },

  subtitle: {
    fontSize: 17,
    color: '#666',
    marginTop: 8,
  },
});