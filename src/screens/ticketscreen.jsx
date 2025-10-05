import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import TicketDetails from '../screens/ticketdetails'; // Adjust this import as per your structure

export default function TicketScreen({ navigation }) {
  return (
    <View style={styles.container}>
      

      <TouchableOpacity
        style={styles.myTicketsBtn}
        onPress={() => navigation.navigate('MyTickets')}
      >
        <Text style={styles.myTicketsText}>My Tickets</Text>
      </TouchableOpacity>
      <TicketDetails />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  myTicketsBtn: {
    marginTop: 24,
    backgroundColor: '#4169e1',
    borderRadius: 25,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  myTicketsText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '700',
  },
});
