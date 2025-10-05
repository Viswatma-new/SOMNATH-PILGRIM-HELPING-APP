import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  Dimensions,
} from 'react-native';

const { width } = Dimensions.get('window');

const vehicleTypes = ['Car', 'Bike', 'Van'];

const initialSlots = [
  { id: 'S1', type: 'Car', available: true },
  { id: 'S2', type: 'Car', available: false },
  { id: 'S3', type: 'Bike', available: true },
  { id: 'S4', type: 'Van', available: false },
  { id: 'S5', type: 'Car', available: true },
  { id: 'S6', type: 'Bike', available: true },
];

export default function ParkingScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('Car');
  const [slots, setSlots] = useState(initialSlots);

  const filteredSlots = slots.filter(
    (slot) =>
      slot.type === selectedVehicle && slot.id.toLowerCase().includes(searchText.toLowerCase()),
  );

  const handleLocateMe = () => {
    Alert.alert('Locate Me', 'This functionality will use GPS to locate you.');
  };

  const onSelectSlot = (slot) => {
    if (!slot.available) {
      Alert.alert('Unavailable', 'This slot is currently unavailable.');
      return;
    }
    navigation.navigate('ParkingRouteScreen', { slot });
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerTextContainer}>
        <Text style={styles.headerText}>Parking Slot Service{'\n'}for Pilgrim</Text>
      </View>

      <TextInput
        style={styles.searchBox}
        placeholder="Search parking slot"
        value={searchText}
        onChangeText={setSearchText}
      />

      <TouchableOpacity style={styles.locateBtn} onPress={handleLocateMe}>
        <Text style={styles.locateBtnText}>Locate Me</Text>
      </TouchableOpacity>

      <View style={styles.vehicleSelector}>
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
              { backgroundColor: item.available ? '#6bd16b' : '#d34e4e' },
            ]}
            onPress={() => onSelectSlot(item)}
          >
            <Text style={styles.slotText}>
              {item.id} - {item.type}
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
    paddingTop: 54,  // increased padding for notch space
    paddingHorizontal: 20,
    backgroundColor: '#FFF8E1',
  },
  headerTextContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFA726',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5, // for android shadow
  },
  headerText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    lineHeight: 22,
  },
  searchBox: {
    height: 42,
    borderColor: '#999',
    borderWidth: 1,
    borderRadius: 18,
    paddingHorizontal: 16,
    fontSize: 16,
    marginBottom: 10,
  },
  locateBtn: {
    backgroundColor: '#6bd16b',
    borderRadius: 18,
    paddingVertical: 8,
    paddingHorizontal: 20,
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  locateBtnText: {
    color: 'white',
    fontWeight: '600',
    fontSize: 16,
  },
  vehicleSelector: {
    flexDirection: 'row',
    marginBottom: 20,
    justifyContent: 'space-around',
  },
  vehicleBtn: {
    paddingVertical: 8,
    paddingHorizontal: 18,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#aaa',
  },
  vehicleBtnSelected: {
    backgroundColor: '#6bd16b',
    borderColor: 'transparent',
  },
  vehicleBtnText: {
    fontSize: 16,
    color: '#444',
  },
  vehicleBtnTextSelected: {
    color: 'white',
    fontWeight: '700',
  },
  slotsContainer: {
    paddingBottom: 24,
  },
  slotCard: {
    height: 50,
    borderRadius: 14,
    justifyContent: 'center',
    paddingHorizontal: 18,
    marginBottom: 12,
  },
  slotText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 16,
  },
});
