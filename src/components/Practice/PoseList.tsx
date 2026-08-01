import React from 'react';
import {useNavigation} from '@react-navigation/native';
import {yogaPoses} from '../../data/yogaPoses';
import {View, Text, StyleSheet} from 'react-native';
import PoseCard from './PoseCard';

interface PoseListProps {
  selectedCategory: string;
}

const PoseList = ({
  selectedCategory,
}: PoseListProps) => {

  const navigation = useNavigation<any>();
  const filteredPoses =
    selectedCategory === 'All'
      ? yogaPoses
      : yogaPoses.filter(
          pose => pose.category === selectedCategory,
        );

        console.log(
  'Selected:',
  selectedCategory,
  'Filtered:',
  filteredPoses.map(p => p.title),
);

  return (
    <View>
      <View style={styles.headerRow}>
     <View>
    <Text style={styles.heading}>
      Recommended For You ✨
    </Text>

     <Text style={styles.subHeading}>
      Today's recommended practice
    </Text>
  </View>
</View>

     {filteredPoses.map((pose) => (
  <PoseCard
    key={pose.id}
    image={pose.image}
    title={pose.title}
    benefit={pose.benefits[0]}
    difficulty={pose.difficulty}
    duration={pose.duration}
    onPress={() =>
  navigation.navigate('PoseDetail', {
    pose: pose,
  })
}
  />
))}
    </View>
  );
};

export default PoseList;
const styles = StyleSheet.create({
  headerRow: {
    marginHorizontal: 20,
    marginBottom: 18,
    marginTop: 6,
  },

  heading: {
    fontSize: 24,
    fontWeight: '700',
    color: '#222',
  },

  subHeading: {
    marginTop: 4,
    fontSize: 14,
    color: '#777',
  },
});