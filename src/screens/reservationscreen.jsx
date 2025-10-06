import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import RNFS from "react-native-fs";

export default function ReservationScreen({ route }) {
  const { imgPath, dataPath } = route.params;
  const [info, setInfo] = useState(null);

  useEffect(() => {
    RNFS.readFile(dataPath, "utf8").then(json => setInfo(JSON.parse(json)));
  }, [dataPath]);

  if (!info) return <Text style={{marginTop: 50}}>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Ticket</Text>
      <Image source={{ uri: "file://" + imgPath }} style={styles.qr} />
      <Text style={styles.label}>Name: {info.name}</Text>
      <Text style={styles.label}>Phone: {info.phone}</Text>
      <Text style={styles.label}>Email: {info.email}</Text>
      <Text style={styles.label}>Age: {info.age}</Text>
      <Text style={styles.label}>Temple: {info.temple}</Text>
      <Text style={styles.label}>Slot: {info.time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 22, marginBottom: 24, fontWeight: "bold" },
  qr: { width: 140, height: 140, marginBottom: 18 },
  label: { fontSize: 16, marginBottom: 10 }
});
