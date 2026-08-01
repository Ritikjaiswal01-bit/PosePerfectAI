import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
   Image,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';

import {
  NavigationProp,
  useNavigation,
} from '@react-navigation/native';

interface PoseHeaderProps {
  image: any;
  title: string;
  difficulty: string;
  duration: string;
  category: string;
}

const PoseHeader = ({
  image,
  title,
  difficulty,
  duration,
  category,
}: PoseHeaderProps) => {
  const navigation = useNavigation<NavigationProp<any>>();
  return (
    <View style={styles.container}>


      <TouchableOpacity
       style={styles.backButton}
       onPress={() => navigation.goBack()}
>
         <Ionicons
            name="arrow-back"
            size={28}
           color="#222"
          />
     </TouchableOpacity>

     <View style={styles.imageContainer}>
     <Image
      source={image}
      style={styles.image}
     />
     </View>

      <Text style={styles.title}>
            {title}
      </Text>

      <Text style={styles.subtitle}>
        {category} • {difficulty}
      </Text>

     <Text style={styles.duration}>
     ⏱ {duration}
     </Text>

    </View>
  );
};

export default PoseHeader;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 20,
    paddingBottom: 20,
  },

  backButton: {
    alignSelf: 'flex-start',
    marginLeft: 20,
    marginBottom: 20,
  },

image: {
  width: '95%',
  height: '95%',
  resizeMode: 'contain',
},

imageContainer: {
  width: '90%',
  height: 260,

  backgroundColor: '#F2FAF5',

  borderRadius: 28,

  alignItems: 'center',
  justifyContent: 'center',

  marginBottom: 28,

  shadowColor: '#000',
  shadowOpacity: 0.06,
  shadowRadius: 12,
  elevation: 3,
},

  title: {
    fontSize: 30,
    fontWeight: '800',
    color: '#222',
    marginTop: 12,
  },

  subtitle: {
    marginTop: 6,
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },

  duration: {
    marginTop: 12,
    fontSize: 16,
    color: '#2DBE60',
    fontWeight: '700',
  },
});