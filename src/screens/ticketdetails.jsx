import React, { useRef, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from "react-native";
import QRCode from "react-native-qrcode-svg";
import RNFS from "react-native-fs";
import DropDownPicker from "react-native-dropdown-picker";

const slotTimes = [
  "06:30-07:30", "07:30-08:30", "08:30-09:30", "09:30-10:30", "10:30-11:30",
  "11:30-12:30", "12:30-13:30", "13:30-14:30", "14:30-15:30", "15:30-16:30",
  "16:30-17:30", "17:30-18:30", "18:30-19:30", "19:30-20:30", "20:30-21:30"
];
const temples = [
  "Shree Somnath Temple",
  "Ambaji Temple",
  "Dwarka"
];

export default function TicketDetails({ navigation }) {
  const [info, setInfo] = useState({ name: "", phone: "", email: "", age: "", time: "", temple: "" });
  const [slotOpen, setSlotOpen] = useState(false);
  const [templeOpen, setTempleOpen] = useState(false);
  const [slotValue, setSlotValue] = useState(null);
  const [templeValue, setTempleValue] = useState(null);

  const qrRef = useRef();

  const onGenerateAndSave = async () => {
    if (!info.name || !info.phone || !info.email || !info.age || !templeValue || !slotValue) {
      Alert.alert("Fill all fields");
      return;
    }
    const ticketData = { ...info, temple: templeValue, time: slotValue };
    const qrValue = JSON.stringify(ticketData);
    qrRef.current.toDataURL(async data => {
      const imgPath = `${RNFS.DocumentDirectoryPath}/ticket_qr.png`;
      const dataPath = `${RNFS.DocumentDirectoryPath}/ticket_data.json`;
      await RNFS.writeFile(imgPath, data, "base64");
      await RNFS.writeFile(dataPath, qrValue, "utf8");
      navigation.navigate("TicketDetails", { imgPath, dataPath });
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create New Ticket</Text>
      <TextInput style={styles.input} placeholder="Name" value={info.name} onChangeText={val => setInfo({ ...info, name: val })} />
      <TextInput style={styles.input} placeholder="Phone" value={info.phone} onChangeText={val => setInfo({ ...info, phone: val })} keyboardType="phone-pad" />
      <TextInput style={styles.input} placeholder="Email" value={info.email} onChangeText={val => setInfo({ ...info, email: val })} keyboardType="email-address" />
      <TextInput style={styles.input} placeholder="Age" value={info.age} onChangeText={val => setInfo({ ...info, age: val })} keyboardType="numeric" />

      <DropDownPicker
        open={templeOpen}
        value={templeValue}
        items={temples.map(label => ({ label, value: label }))}
        setOpen={setTempleOpen}
        setValue={setTempleValue}
        style={styles.dropdown}
        placeholder="Which temple?"
        containerStyle={{ marginBottom: 14 }}
      />

      <DropDownPicker
        open={slotOpen}
        value={slotValue}
        items={slotTimes.map(label => ({ label, value: label }))}
        setOpen={setSlotOpen}
        setValue={setSlotValue}
        style={styles.dropdown}
        placeholder="Select time slot"
        containerStyle={{ marginBottom: 18 }}
      />

      <View style={{ marginVertical: 20 }}>
        <QRCode value={JSON.stringify({ ...info, temple: templeValue, time: slotValue })} size={140} getRef={qrRef} />
      </View>
      <TouchableOpacity style={styles.button} onPress={onGenerateAndSave}>
        <Text style={styles.buttonTxt}>Generate & Save Ticket</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 18, backgroundColor: "#fff", flexGrow: 1 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 16, textAlign: "center" },
  input: { borderWidth: 1, borderColor: "#aaa", borderRadius: 7, padding: 12, marginBottom: 11 },
  dropdown: { borderColor: "#aaa" },
  button: { backgroundColor: "#725cf6", borderRadius: 7, padding: 15, alignItems: "center", marginTop: 10 },
  buttonTxt: { color: "#fff", fontWeight: "bold" }
});
