import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

interface AICoachCardProps {
  onPress: () => void;
}

const AICoachCard = ({
  onPress,
}: AICoachCardProps) => {
  return (
    <View style={styles.card}>

      <Text style={styles.title}>
        🤖 AI Coach Ready
      </Text>

      <Text style={styles.description}>
        Your AI coach will analyze your posture
        and guide you step by step in real time.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={onPress}>

        <Text style={styles.buttonText}>
          📷 Start AI Coaching
        </Text>

      </TouchableOpacity>

    </View>
  );
};

export default AICoachCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#2DBE60',

    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 40,

    padding: 24,

    borderRadius: 26,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },

  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },

  description: {
    color: '#F5FFF8',
    fontSize: 16,
    marginTop: 12,
    lineHeight: 24,
  },

  button: {
    marginTop: 28,

    backgroundColor: '#fff',

    paddingVertical: 18,

    borderRadius: 18,

    alignItems: 'center',
  },

  buttonText: {
    color: '#2DBE60',
    fontWeight: '700',
    fontSize: 17,
  },
});