import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

interface PoseCardProps {
  image: any;
  title: string;
  benefit: string;
  difficulty: string;
  duration: string;
  onPress?: () => void;
}

const PoseCard = ({
  image,
  title,
  benefit,
  difficulty,
  duration,
  onPress,
}: PoseCardProps) => {
  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.75}
      onPress={onPress}>

      <Image
        source={image}
        style={styles.image}
      />

      <View style={styles.info}>

        <Text style={styles.title}>
          {title}
        </Text>

    <View style={styles.benefitRow}>
    <Ionicons
    name="fitness-outline"
    size={15}
    color="#2DBE60"
     />

     <Text style={styles.benefit}>
       {benefit}
     </Text>
     </View>

       <View
        style={[
         styles.levelBadge,
       {
         backgroundColor:
        difficulty === 'Beginner'
          ? '#E8F8EE'
          : '#FFF4E5',
        },
      ]}>
     <Text
      style={[
      styles.levelText,
      {
        color:
          difficulty === 'Beginner'
            ? '#2DBE60'
            : '#F5A623',
         },
      ]}>
       {difficulty}
     </Text>
     </View>

       <View style={styles.bottomRow}>

      <Text style={styles.time}>
         ⏱ {duration}
           </Text>

        <View style={styles.aiBadge}>
         <Text style={styles.aiText}>
              ✨ AI Coach Ready
             </Text>
         </View>

</View>

      </View>

      <View style={styles.arrowContainer}>
      <Ionicons
       name="chevron-forward"
      size={24}
      color="#999"
      />
    </View>
    </TouchableOpacity>
  );
};

export default PoseCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 12,
    borderRadius: 18,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    paddingHorizontal: 16,
    shadowRadius: 6,
  },

  image: {
    width: 82,
    height: 82,
    borderRadius: 16,
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#222',
  },

 benefitRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 5,
},

benefit: {
  marginLeft: 6,
  fontSize: 13,
  color: '#666',
  fontWeight: '500',
},

levelBadge: {
  alignSelf: 'flex-start',
  paddingHorizontal: 12,
  paddingVertical: 4,
  borderRadius: 15,
  marginTop: 6,
},

levelText: {
  fontSize: 12,
  fontWeight: '700',
},

bottomRow: {
  flexDirection: 'row',
  alignItems: 'center',
  marginTop: 8,
},

aiBadge: {
  marginLeft: 12,
  backgroundColor: '#F3E8FF',
  paddingHorizontal: 10,
  paddingVertical: 4,
  borderRadius: 20,
},

aiText: {
  color: '#7C3AED',
  fontSize: 11,
  fontWeight: '700',
},

arrowContainer: {
  justifyContent: 'center',
  alignItems: 'center',
  
},

 time: {
  color: '#777',
  fontSize: 13,
  fontWeight: '500',
},
});