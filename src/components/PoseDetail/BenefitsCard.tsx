import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

interface BenefitsCardProps {
  benefits: string[];
}

const BenefitsCard = ({
  benefits,
}: BenefitsCardProps) => {
  return (
    <View style={styles.card}>

      <Text style={styles.heading}>
        💚 Why practice this pose?
      </Text>

      {benefits.map((benefit, index) => (
        <View
          key={index}
          style={styles.row}>

          <Ionicons
            name="checkmark-circle"
            size={22}
            color="#2DBE60"
          />

          <Text style={styles.text}>
            {benefit}
          </Text>

        </View>
      ))}

    </View>
  );
};

export default BenefitsCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',

    marginHorizontal: 20,
    marginTop: 24,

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
    alignItems: 'center',
    marginBottom: 14,
  },

  text: {
    marginLeft: 12,
    fontSize: 16,
    color: '#555',
    flex: 1,
  },
});