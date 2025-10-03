import React, { useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Alert } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { captureRef } from 'react-native-view-shot';
import * as Sharing from 'expo-sharing';

const { width } = Dimensions.get('window');

export default function ReservationScreen({ route, navigation }) {
  const { name, age, phone, email, selectedSlot } = route.params;
  const qrRef = useRef(null);

  const reservationDetails = {
    TicketID: 'PLG' + Date.now().toString().slice(-6),
    Name: name,
    Age: age,
    Phone: phone,
    Email: email,
    Slot: selectedSlot,
    ReservedAt: new Date().toLocaleString(),
  };

  const qrValue = JSON.stringify(reservationDetails);

  const handleShare = async () => {
    try {
      if (!(await Sharing.isAvailableAsync())) {
        Alert.alert('Sharing is not available on this device');
        return;
      }
      const uri = await captureRef(qrRef, {
        format: 'png',
        quality: 1,
      });
      await Sharing.shareAsync(uri);
    } catch (error) {
      Alert.alert('Error', 'Could not share QR code: ' + error.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.header}>Reservation Details</Text>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{reservationDetails.Name}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Age:</Text>
          <Text style={styles.value}>{reservationDetails.Age}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Phone:</Text>
          <Text style={styles.value}>{reservationDetails.Phone}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{reservationDetails.Email}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Slot:</Text>
          <Text style={styles.value}>{reservationDetails.Slot}</Text>
        </View>

        <Text style={styles.ticketId}>Ticket ID: {reservationDetails.TicketID}</Text>

        <View ref={qrRef} collapsable={false} style={styles.qrContainer}>
          <QRCode value={qrValue} size={170} />
        </View>

        <Text style={styles.note}>Please show this QR code when boarding.</Text>

        <TouchableOpacity style={styles.button} onPress={handleShare}>
          <Text style={styles.buttonText}>Share QR Code</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { marginTop: 10 }]}
          onPress={() => navigation.popToTop()}
        >
          <Text style={styles.buttonText}>Done</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0e6fa',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: width * 0.92,
    backgroundColor: '#fff',
    borderRadius: 26,
    padding: 26,
    elevation: 13,
    alignItems: 'center',
  },
  header: { fontSize: 24, fontWeight: '700', color: '#111243', marginBottom: 14 },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: 3,
  },
  label: { fontWeight: '600', color: '#8192ae', width: 80 },
  value: { flex: 1, fontWeight: '500', color: '#222145' },
  ticketId: { marginVertical: 9, fontWeight: '600', color: '#b567c5', fontSize: 16 },
  qrContainer: {
    padding: 20,
    backgroundColor: '#f7f8fa',
    borderRadius: 20,
    marginVertical: 12,
  },
  note: { fontSize: 13, color: '#8e8c9f', marginBottom: 18, textAlign: 'center' },
  button: {
    backgroundColor: '#3335ae',
    paddingVertical: 15,
    width: '100%',
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontWeight: '600', fontSize: 18 },
});
