import React from 'react';
import { View, Image, TouchableOpacity, Text, StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function LandingPage({ navigation }) {
  return (
    <View style={styles.container}>
      {/* Background Layers */}
      <View style={[styles.bgRect, styles.bgRect1]} />
      <View style={[styles.bgRect, styles.bgRect2]} />
      <View style={[styles.bgRect, styles.bgRect3]} />

      {/* Foreground Card */}
      <View style={styles.foregroundCard}>
      
        <View style={styles.buttonColumn}>  {/* renamed from buttonRow */}
  <TouchableOpacity
    style={styles.button}
    onPress={() => navigation.navigate('Ticket')}
  >
    <Text style={styles.buttonText}>Get Ticket</Text>
  </TouchableOpacity>
  <TouchableOpacity
    style={[styles.button, { marginTop: 20 }]}  // add marginTop for spacing
    onPress={() => navigation.navigate('Home')}
  >
    <Text style={styles.buttonText}>Home</Text>
  </TouchableOpacity>
</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#102046',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bgRect: {
    position: 'absolute',
    width: width * 0.85,
    height: height * 0.6,
    borderRadius: 38,
  },
  bgRect1: {
    backgroundColor: '#102046',
    opacity: 0.99,
    top: height * 0.2,
    left: width * 0.05,
    zIndex: 1,
  },
  bgRect2: {
    backgroundColor: '#1741ab',
    opacity: 0.85,
    top: height * 0.15,
    left: width * 0.09,
    zIndex: 2,
  },
  bgRect3: {
    backgroundColor: '#2236a0',
    opacity: 0.8,
    top: height * 0.1,
    left: width * 0.13,
    zIndex: 3,
  },
foregroundCard: {
  position: 'absolute',
  width: width * 0.72,
  height: height * 0.4,
  backgroundColor: '#fff',
  borderRadius: 30,
  top: height * 0.26,
  left: width * 0.14,
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 5,
  elevation: 8,
  shadowColor: '#333',
  shadowOpacity: 0.13,
  shadowOffset: { width: 2, height: 4 },
  shadowRadius: 10,
},

buttonColumn: {
  flexDirection: 'column',
  alignItems: 'center',
},

  buttonRow: {
    flexDirection: 'row',
  },
  button: {
    backgroundColor: '#14428C',
    marginHorizontal: 12,
    paddingVertical: 13,
    paddingHorizontal: 25,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 18,
    letterSpacing: 1,
  },
});
