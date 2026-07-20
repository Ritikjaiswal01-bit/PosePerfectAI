import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';

const WelcomeScreen = ({ navigation }: any) => {
  return (
   <View style={styles.container}>
  <Image
    source={require('../../assets/images/logo.png')}
    style={styles.logo}
    resizeMode="contain"
  />

  <Text style={styles.title}>
  PosePerfect <Text style={styles.aiText}>AI</Text>
</Text>

  <Text style={styles.subtitle}>
    AI-Powered Yoga Pose 
    Analysis & Correction
  </Text>

  <TouchableOpacity
  style={styles.button}
  onPress={() => navigation.navigate('Home')}>
  <Text style={styles.buttonText}>Get Started</Text>
</TouchableOpacity>

  <Text style={styles.bottomText}>
    Stay Fit. Stay Balanced.
  </Text>
</View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FBF8',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 25,
  },

  logo: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },

  title: {
    fontSize: 38,
    fontWeight: '800',
    color: '#202020',
  },

  aiText: {
  color: '#2DBE60',
},

  subtitle: {
    marginTop: 10,
    textAlign: 'center',
    color: '#666',
    fontSize: 18,
    lineHeight: 28,
    marginBottom: 50,
  },

  button: {
    width: '92%',
    height: 60,
    backgroundColor: '#2DBE60',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',

    elevation: 8,

    shadowColor: '#2DBE60',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 6,
    },
  },

  buttonText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },

  bottomText: {
    marginTop: 28,
    color: '#7A7A7A',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default WelcomeScreen;