import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const popularRoutes = [
  { from: 'DXB', to: 'LHE', fromName: 'Dubai', toName: 'Lahore', time: '1h 30m', price: 180 },
  { from: 'NYC', to: 'LA', fromName: 'New York', toName: 'Los Angeles', time: '5h 15m', price: 200 },
  { from: 'LDN', to: 'PAR', fromName: 'London', toName: 'Paris', time: '2h 10m', price: 150 },
];

export default function HomePage({ navigation }) {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('March 6, 2024');
  const [passengerCount, setPassengerCount] = useState(1);
  const [seatClass, setSeatClass] = useState('Economy');

  const renderRoute = ({ item }) => (
    <View style={styles.routeCard}>
      <View style={styles.routeInfo}>
        <View style={styles.cityPair}>
          <Text style={styles.cityCode}>{item.from}</Text>
          <Ionicons name="airplane-outline" size={20} color="#555" style={{ marginHorizontal: 8 }} />
          <Text style={styles.cityCode}>{item.to}</Text>
        </View>
        <Text style={styles.routeTime}>{item.time}</Text>
      </View>
      <Text style={styles.price}>${item.price}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchCard}>
        <View style={styles.inputRow}>
          <Ionicons name="airplane" size={20} color="#555" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.input}
            placeholder="From"
            value={from}
            onChangeText={setFrom}
          />
        </View>
        <View style={styles.inputRow}>
          <Ionicons name="airplane-outline" size={20} color="#555" style={{ marginRight: 8 }} />
          <TextInput
            style={styles.input}
            placeholder="To"
            value={to}
            onChangeText={setTo}
          />
        </View>
        <View style={styles.inputRow}>
          <Ionicons name="calendar-outline" size={20} color="#555" style={{ marginRight: 8 }} />
          <Text style={styles.input}>{date}</Text>
        </View>
        <View style={styles.inputRow}>
          <Ionicons name="person-outline" size={20} color="#555" style={{ marginRight: 8 }} />
          <Text style={styles.input}>{passengerCount} Passenger(s), {seatClass}</Text>
        </View>

        <TouchableOpacity
          style={styles.searchButton}
          onPress={() => alert('Search triggered')}
        >
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.popularRoutesHeader}>
        <Text style={styles.popularRoutesText}>Popular Routes</Text>
        <TouchableOpacity>
          <Text style={styles.seeAllText}>See all</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={popularRoutes}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.from + item.to}
        renderItem={renderRoute}
        contentContainerStyle={styles.popularRoutesList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 36,
  },
  searchCard: {
    marginHorizontal: 20,
    marginBottom: 25,
    padding: 16,
    borderRadius: 16,
    borderColor: '#ddd',
    borderWidth: 1,
    backgroundColor: '#fefefe',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomColor: '#dedede',
    borderBottomWidth: 1,
    paddingVertical: 14,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
  },
  searchButton: {
    marginTop: 20,
    backgroundColor: '#0071e3',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  searchButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
  popularRoutesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 8,
  },
  popularRoutesText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#222',
  },
  seeAllText: {
    fontSize: 15,
    color: '#0071e3',
  },
  popularRoutesList: {
    paddingLeft: 20,
  },
  routeCard: {
    width: width * 0.6,
    backgroundColor: '#f6f7fb',
    borderRadius: 20,
    marginRight: 16,
    paddingVertical: 18,
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  routeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cityPair: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cityCode: {
    fontSize: 28,
    fontWeight: '800',
    color: '#1a1a1a',
  },
  routeTime: {
    fontSize: 15,
    fontWeight: '600',
    color: '#555',
  },
  price: {
    marginTop: 14,
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2f8d46',
  },
});
