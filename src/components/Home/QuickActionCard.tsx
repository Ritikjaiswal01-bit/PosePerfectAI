import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

type Props = {
  icon: string;
  title: string;
  subtitle: string;
  onPress?: () => void;
};

const QuickActionCard = ({
  icon,
  title,
  subtitle,
  onPress,
}: Props) => {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}>

      <View style={styles.iconContainer}>
        <Ionicons
          name={icon as any}
          size={26}
          color="#2DBE60"
        />
      </View>

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.subtitle}>
        {subtitle}
      </Text>

    </TouchableOpacity>
  );
};

export default QuickActionCard;

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 15,

    elevation: 4,

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },

  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#EAF8EF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
  },

  subtitle: {
    marginTop: 5,
    color: '#777',
    fontSize: 14,
  },
});