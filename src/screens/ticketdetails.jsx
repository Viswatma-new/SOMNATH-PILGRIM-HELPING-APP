import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Dimensions, ScrollView } from 'react-native'; // Picker deprecated, use @react-native-picker/picker
import { Picker } from '@react-native-picker/picker';


const { width } = Dimensions.get('window');

const timeSlots = [
  '06:30 AM - 07:30 AM',
  '07:30 AM - 08:30 AM',
  '08:30 AM - 09:30 AM',
  '09:30 AM - 10:30 AM',
  '10:30 AM - 11:30 AM',
  '11:30 AM - 12:30 PM',
  '12:30 PM - 01:30 PM',
  '01:30 PM - 02:30 PM',
  '02:30 PM - 03:30 PM',
  '03:30 PM - 04:30 PM',
  '04:30 PM - 05:30 PM',
  '05:30 PM - 06:30 PM',
  '06:30 PM - 07:30 PM',
  '07:30 PM - 08:30 PM',
  '08:30 PM - 09:30 PM',
];

export default function TicketDetails({ navigation }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(timeSlots[0]);

  const handleGetTicket = () => {
    if (!name || !age || !phone || !email || !selectedSlot) {
      alert('Please fill all fields and select a time slot');
      return;
    }
    navigation.navigate('Reservation', { name, age, phone, email, selectedSlot });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Enter Details</Text>

        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Age"
          keyboardType="number-pad"
          value={age}
          onChangeText={setAge}
        />
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <Text style={{ marginTop: 10, fontWeight: 'bold' }}>Select Time Slot</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedSlot}
            onValueChange={(itemValue) => setSelectedSlot(itemValue)}
            style={styles.picker}
          >
            {timeSlots.map((slot) => (
              <Picker.Item key={slot} label={slot} value={slot} />
            ))}
          </Picker>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleGetTicket}>
          <Text style={styles.buttonText}>Get Ticket</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, { marginTop: 10, backgroundColor: '#777' }]} onPress={() => navigation.goBack()}>
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5f6fa',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  card: {
    width: width * 0.9,
    backgroundColor: '#fff',
    borderRadius: 26,
    padding: 25,
    elevation: 10,
    shadowColor: '#c2c2c2',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.11,
    shadowRadius: 6,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 22,
    color: '#1e2227',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#d3d7e2',
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
    fontSize: 17,
    backgroundColor: '#fafbfc',
  },
  pickerContainer: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#d3d7e2',
    borderRadius: 10,
    marginTop: 6,
  },
  picker: {
    height: 50,
    width: '100%',
  },
  button: {
    marginTop: 20,
    width: '100%',
    backgroundColor: '#3335ae',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 18,
  },
});
