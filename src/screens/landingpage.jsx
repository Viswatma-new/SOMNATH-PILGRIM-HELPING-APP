import React from 'react';
import { View, Text, ImageBackground, TouchableOpacity, Image, StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function LandingPage({ navigation }) {
  return (
    <ImageBackground
      source={require('../../assets/somnath.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.title}>somnath pilgrim{'\n'}experience</Text>
        <Text style={styles.subtitle}>सोमनाथ मंदिर दर्शन{'\n'}का आपका सहज साथी</Text>
        
        <View style={styles.buttonsContainer}>
          <TouchableOpacity
            style={[styles.button, styles.getTicketButton]}
            onPress={() => navigation.navigate('Ticket')}
          >
            <Text style={styles.buttonText}>Get Ticket</Text>
            <Image source={require('../../assets/qr-code.png')} style={styles.icon} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.homeButton]}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.buttonText}>Home/Login</Text>
            <Image source={require('../../assets/home.png')} style={styles.icon} />
          </TouchableOpacity>
        </View>

        <Text style={styles.footerMain}>ॐ नमः शिवाय</Text>
        <Text style={styles.footerSub}>Blessings of Lord Shiva be with you</Text>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width,
    height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
  },
  title: {
    color: '#be7e19',
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 4,
    marginTop: 60,
    letterSpacing: 1.2,
    textShadowColor: 'rgba(40,30,0,0.5)',
    textShadowOffset: {width: 2, height: 2},
    textShadowRadius: 2,
    
  },
  
  subtitle: {
    color: 'white',
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 42,
    fontWeight: '500',
  },
  buttonsContainer: {
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    paddingVertical: 13,
    paddingHorizontal: 25,
    marginBottom: 16,
    width: 210,
    justifyContent: 'center',
    elevation: 3,
  },
  getTicketButton: {
    backgroundColor: '#3978f5',
  },
  homeButton: {
    backgroundColor: '#f1994b',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 18,
    marginRight: 12,
  },
  icon: {
    width: 22,
    height: 22,
    resizeMode: 'contain',
  },
  footerMain: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 22,
    textAlign: 'center',
    marginTop: 34,
  },
  footerSub: {
    color: 'white',
    fontSize: 13,
    fontStyle: 'italic',
    marginTop: 4,
    textAlign: 'center',
  },
});

