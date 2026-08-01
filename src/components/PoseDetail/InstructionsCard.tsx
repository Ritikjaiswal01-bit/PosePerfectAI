import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

interface InstructionsCardProps {
  steps: string[];
}

const InstructionsCard = ({
  steps,
}: InstructionsCardProps) => {
  return (
    <View style={styles.card}>

      <Text style={styles.heading}>
        🧘 How to Perform
      </Text>

      {steps.map((step, index) => (
        <View
          key={index}
          style={styles.row}>

          <View style={styles.numberCircle}>
            <Text style={styles.number}>
              {index + 1}
            </Text>
          </View>

          <Text style={styles.step}>
            {step}
          </Text>

        </View>
      ))}

    </View>
  );
};

export default InstructionsCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',

    marginHorizontal: 20,
    marginTop: 20,

    padding: 20,

    borderRadius: 24,

    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },

  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: '#222',
    marginBottom: 18,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 18,
  },

  numberCircle: {
    width: 30,
    height: 30,

    borderRadius: 15,

    backgroundColor: '#2DBE60',

    justifyContent: 'center',
    alignItems: 'center',

    marginRight: 14,
  },

  number: {
    color: '#fff',
    fontWeight: '700',
  },

  step: {
    flex: 1,
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
});