import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import RNFS from "react-native-fs";

export default function MyTicket() {
  const imgPath = `${RNFS.DocumentDirectoryPath}/ticket_qr.png`;
  const dataPath = `${RNFS.DocumentDirectoryPath}/ticket_data.json`;
  const [info, setInfo] = useState(null);
  const [imgExists, setImgExists] = useState(false);

  useEffect(() => {
    const load = async () => {
      // Check if file exists
      const exists = await RNFS.exists(imgPath);
      setImgExists(exists);
      if (!exists) return;
      const data = await RNFS.readFile(dataPath, "utf8");
      setInfo(JSON.parse(data));
    };
    load();
  }, []);

  if (!imgExists) return <Text style={{marginTop: 50, textAlign: 'center'}}>No saved ticket found.</Text>;
  if (!info) return <Text style={{marginTop: 50}}>Loading...</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Saved Ticket</Text>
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
  container: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 22, marginBottom: 24, fontWeight: "bold" },
  qr: { width: 140, height: 140, marginBottom: 18 },
  label: { fontSize: 16, marginBottom: 10 }
});
