import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, Alert } from 'react-native';

// Sample vehicle types
const vehicleTypes = ['Car', 'Bike', 'Van'];

// Sample parking slots data
const parkingSlots = [
  { id: 'A1', vehicleType: 'Car', available: true },
  { id: 'A2', vehicleType: 'Car', available: false },
  { id: 'B1', vehicleType: 'Bike', available: true },
  { id: 'B2', vehicleType: 'Bike', available: true },
  { id: 'C1', vehicleType: 'Van', available: false },
  { id: 'C2', vehicleType: 'Van', available: true },
];

export default function ParkingScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  // Filter parking slots based on selected vehicle type and search text
  const filteredSlots = parkingSlots.filter(
    (slot) =>
      (selectedVehicle ? slot.vehicleType === selectedVehicle : true) &&
      slot.id.toLowerCase().includes(searchText.toLowerCase())
  );

  const onLocateMe = () => {
    Alert.alert('Locate Me', 'Locate Me functionality will get current GPS location (to implement)');
  };

  const onSlotPress = (slot) => {
    if (!slot.available) {
      Alert.alert('Unavailable', 'This parking slot is currently unavailable.');
      return;
    }
    // Navigate to route screen with slot info
    navigation.navigate('ParkingRoute', { slot });
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.searchBox}
        placeholder="Search parking slot"
        value={searchText}
        onChangeText={setSearchText}
      />
      <TouchableOpacity style={styles.locateBtn} onPress={onLocateMe}>
        <Text style={styles.locateBtnText}>Locate Me</Text>
      </TouchableOpacity>

      <View style={styles.vehicleSelection}>
        {vehicleTypes.map((type) => (
          <TouchableOpacity
            key={type}
            style={[
              styles.vehicleBtn,
              selectedVehicle === type && styles.vehicleBtnSelected,
            ]}
            onPress={() => setSelectedVehicle(type)}
          >
            <Text
              style={[
                styles.vehicleBtnText,
                selectedVehicle === type && styles.vehicleBtnTextSelected,
              ]}
            >
              {type}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredSlots}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.slotsContainer}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.slotCard,
              { backgroundColor: item.available ? 'green' : 'red' },
            ]}
            onPress={() => onSlotPress(item)}
          >
            <Text style={styles.slotText}>
              {item.id} ({item.vehicleType})
            </Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 18,
    backgroundColor: '#f5f5f5',
  },
  searchBox: {
    borderColor: '#aaa',
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 24,
    paddingVertical: 12,
    marginBottom: 16,
    fontSize: 16,
  },
  locateBtn: {
    backgroundColor: '#0077cc',
    borderRadius: 20,
    paddingVertical: 12,
    paddingHorizontal: 28,
    alignSelf: 'flex-start',
    marginBottom: 18,
  },
  locateBtnText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  vehicleSelection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  vehicleBtn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  vehicleBtnSelected: {
    backgroundColor: '#0077cc',
  },
  vehicleBtnText: {
    fontSize: 16,
    color: '#333',
  },
  vehicleBtnTextSelected: {
    color: 'white',
    fontWeight: '700',
  },
  slotsContainer: {
    paddingBottom: 40,
  },
  slotCard: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 14,
    marginBottom: 16,
  },
  slotText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
});
