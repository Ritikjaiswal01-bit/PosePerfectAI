import React from 'react';
import {
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const HeroBanner = () => {
  return (
    <ImageBackground
      source={require('../../assets/images/heroBanner.jpg')}
      imageStyle={styles.image}
      style={styles.container}>

      <View style={styles.overlay}>

        <Text style={styles.title}>
         Start Your
         Yoga Journey    
        </Text>

        <Text style={styles.subtitle}>
          with AI Guidance
        </Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>
            Start Session
          </Text>
        </TouchableOpacity>

      </View>

    </ImageBackground>
  );
};

export default HeroBanner;

const styles = StyleSheet.create({
  container: {
    height: 250,
    marginTop: 25,
    borderRadius: 25,
    overflow: 'hidden',
    justifyContent: 'center',
  },

  image: {
    borderRadius: 25,
  },

  overlay: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,

    backgroundColor: 'rgba(0,0,0,0.15)',
  },

  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    width: '60%',
  },

  subtitle: {
    color: '#fff',
    fontSize: 17,
    marginTop: 8,
  },

  button: {
    marginTop: 25,
    marginBottom: 7,
    marginLeft: -9,
    backgroundColor: '#2DBE60',
    width: 140,
    height: 46,
    borderRadius: 23,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});