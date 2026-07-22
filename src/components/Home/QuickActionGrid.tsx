import React from 'react';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import QuickActionCard from './QuickActionCard';

const QuickActionGrid = () => {
  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Quick Actions
      </Text>

      <View style={styles.row}>
        <QuickActionCard
          icon="play-circle-outline"
          title="Practice"
          subtitle="Start Session"
        />

        <QuickActionCard
          icon="book-outline"
          title="Library"
          subtitle="Explore Poses"
        />
      </View>

      <View style={styles.row}>
        <QuickActionCard
          icon="stats-chart-outline"
          title="Progress"
          subtitle="View Stats"
        />

        <QuickActionCard
          icon="document-text-outline"
          title="Reports"
          subtitle="Analytics"
        />
      </View>

    </View>
  );
};

export default QuickActionGrid;

const styles = StyleSheet.create({
  container: {
    marginTop: 25,
  },

  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
    marginBottom: 18,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});