import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';

const { width } = Dimensions.get('window');

const iconData = [
  {
    label: 'Parking Spot',
    icon: require('../../assets/parking.png'),
    onPress: (navigation) => navigation.navigate('Parking'),
  },
  {
    label: 'QR ticket',
    icon: require('../../assets/qr-ticket.png'),
    onPress: (navigation) => navigation.navigate('Ticket2'),  // Updated navigation
  },
  { label: 'Waiting Time', icon: require('../../assets/wait.png'), onPress: null },
  { label: 'Temple Map and guide', icon: require('../../assets/map.png'), onPress: null },
  { label: 'Arti Schedule', icon: require('../../assets/arti-time.png'), onPress: null },
  { label: 'Book Prasad', icon: require('../../assets/prasad.png'), onPress: null },
  { label: 'Donate & Seva', icon: require('../../assets/donation.png'), onPress: null },
  { label: 'Events Calendar', icon: require('../../assets/arti-time.png'), onPress: null }, // Add your events icon and navigation later
];

function ImageCarousel() {
  const images = [
    require('../../assets/ambaji.png'),
    require('../../assets/somnath.jpg'),
    require('../../assets/dwarka.png'),
  ];

  return (
    <View style={carouselStyles.carouselContainer}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        {images.map((img, idx) => (
          <Image
            key={idx}
            source={img}
            style={carouselStyles.carouselImage}
            resizeMode="cover"
          />
        ))}
      </ScrollView>
    </View>
  );
}

const carouselStyles = StyleSheet.create({
  carouselContainer: {
    width: width * 0.85,
    height: 110,
    borderRadius: 18,
    overflow: 'hidden',
    alignSelf: 'center',
    marginVertical: 26,
    backgroundColor: '#eee',
  },
  carouselImage: {
    width: width * 0.85,
    height: 110,
    borderRadius: 18,
  },
});

export default function HomePage({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Image source={require('../../assets/temple-logo.png')} style={styles.logo} />
          <TouchableOpacity style={styles.sosButton}>
            <Text style={styles.sosText}>SOS</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sanskritHeader}>हर हर महादेव</Text>

        <View style={styles.greetingContainer}>
          <Text style={styles.greetingText}>Hi, Rishi !</Text>
          <Text style={styles.greetingSub}>Welcome to Somnath Pilgrim Experience</Text>
        </View>

        <ImageCarousel />

        <View style={styles.iconGrid}>
          {iconData.map(({ label, icon, onPress }, idx) => (
            <TouchableOpacity
              key={idx}
              style={styles.iconButton}
              onPress={() => onPress && onPress(navigation)}
              disabled={!onPress}
            >
              <Image source={icon} style={styles.icon} />
              <Text style={styles.iconLabel}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerMain}>ॐ नमः शिवाय</Text>
          <Text style={styles.footerSub}>Blessings of Lord Shiva be with you</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 36,
    backgroundColor: '#ffb873',
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    backgroundColor: '#ff9433',
    alignItems: 'center',
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 14,
    paddingBottom: 12,
  },
  logo: {
    width: 44,
    height: 44,
    resizeMode: 'contain',
  },
  sosButton: {
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sosText: {
    fontWeight: '700',
    fontSize: 14,
    color: '#e13e00',
  },
  sanskritHeader: {
    fontFamily: 'Samarkan',
    fontSize: 28,
    color: '#601b0b',
    marginVertical: 8,
    textAlign: 'center',
  },
  greetingContainer: {
    width: '100%',
    marginBottom: 14,
  },
  greetingText: {
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 2,
  },
  greetingSub: {
    fontStyle: 'italic',
    fontSize: 14,
    color: '#362916',
  },
  iconGrid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  iconButton: {
    width: (width - 60) / 4,
    alignItems: 'center',
    marginBottom: 26,
  },
  icon: {
    width: 52,
    height: 52,
    resizeMode: 'contain',
    marginBottom: 12,
    backgroundColor: '#fff',
    borderRadius: 12,
  },
  iconLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#5b3a00',
    textAlign: 'center',
  },
  footer: {
    marginTop: 26,
    alignItems: 'center',
  },
  footerMain: {
    fontFamily: 'Samarkan',
    fontSize: 20,
    color: '#531b07',
    fontWeight: 'bold',
  },
  footerSub: {
    fontSize: 13,
    fontStyle: 'italic',
    color: '#531b07',
    marginTop: 6,
  },
});
