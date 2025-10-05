import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ScrollView,
} from 'react-native';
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

export default function TicketScreen({ navigation }) {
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
        <Text style={styles.title}>Enter Your Details</Text>

        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
          placeholderTextColor="#666"
        />
        <TextInput
          style={styles.input}
          placeholder="Age"
          keyboardType="number-pad"
          value={age}
          onChangeText={setAge}
          placeholderTextColor="#666"
        />
        <TextInput
          style={styles.input}
          placeholder="Phone Number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
          placeholderTextColor="#666"
        />
        <TextInput
          style={styles.input}
          placeholder="Email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
          placeholderTextColor="#666"
        />

        <Text style={styles.label}>Select Time Slot</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={selectedSlot}
            onValueChange={itemValue => setSelectedSlot(itemValue)}
            style={styles.picker}
          >
            {timeSlots.map(slot => (
              <Picker.Item key={slot} label={slot} value={slot} />
            ))}
          </Picker>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleGetTicket}>
          <Text style={styles.buttonText}>Get Ticket</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.cancelButton]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.myTicketsBtn}
          onPress={() => navigation.navigate('MyTickets')} // Navigate to your MyTickets screen
        >
          <Text style={styles.myTicketsText}>My Tickets</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f2f4f8',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 30,
  },
  card: {
    width: width * 0.9,
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 30,
    elevation: 12,
    shadowColor: '#a0a0a0',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 25,
    color: '#232323',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#cbd2d9',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginBottom: 16,
    fontSize: 17,
    color: '#222',
    backgroundColor: '#fafafa',
  },
  label: {
    marginTop: 12,
    fontWeight: '700',
    fontSize: 16,
    alignSelf: 'flex-start',
    marginBottom: 6,
    color: '#505050',
  },
  pickerContainer: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#cbd2d9',
    borderRadius: 12,
    overflow: 'hidden',
  },
  picker: {
    height: 55,
    width: '100%',
  },
  button: {
    marginTop: 24,
    width: '100%',
    backgroundColor: '#3f51b5',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '700',
    fontSize: 18,
  },
  cancelButton: {
    backgroundColor: '#777',
  },
  myTicketsBtn: {
    marginTop: 20,
    backgroundColor: '#4169e1',
    borderRadius: 25,
    paddingVertical: 12,
    paddingHorizontal: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  myTicketsText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '700',
  },
});
