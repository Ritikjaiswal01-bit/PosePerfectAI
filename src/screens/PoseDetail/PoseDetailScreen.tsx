import React from 'react';
import {ScrollView} from 'react-native';
import {RouteProp, useRoute} from '@react-navigation/native';
import BenefitsCard from '../../components/PoseDetail/BenefitsCard';
import InstructionsCard from '../../components/PoseDetail/InstructionsCard';
import AICoachCard from '../../components/PoseDetail/AICoachCard';
import {RootStackParamList} from '../../navigation/AppNavigator';
import {SafeAreaView, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';

import PoseHeader from '../../components/PoseDetail/PoseHeader';

const PoseDetailScreen = () => {
  const route =
  useRoute<RouteProp<RootStackParamList, 'PoseDetail'>>();

  const {pose} = route.params;

  const navigation = useNavigation<any>();
  return (
   <SafeAreaView style={styles.container}>
  <ScrollView
    showsVerticalScrollIndicator={false}>

    <PoseHeader
      image={pose.image}
      title={pose.title}
      difficulty={pose.difficulty}
      duration={pose.duration}
      category={pose.category}
    />

    <BenefitsCard
      benefits={pose.benefits}
    />

    <InstructionsCard
     steps={pose.steps}
    />

    <AICoachCard
  onPress={() => navigation.navigate('Camera')}
   />

  </ScrollView>
  </SafeAreaView>
  );
};

export default PoseDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7FAF8',
  },
});