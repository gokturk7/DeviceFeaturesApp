import { View, Text, Button, Alert, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import * as Notifications from 'expo-notifications';
import { useState } from 'react';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function LocationScreen() {
  const [coords, setCoords] = useState(null);

  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Konum İzni Gerekli');
      return;
    }

    const location = await Location.getCurrentPositionAsync({});
    setCoords(location.coords);

    const { status: notifStatus } = await Notifications.requestPermissionsAsync();
    if (notifStatus === 'granted') {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Konum Alındı 📍',
          body: `Koordinatlar: ${location.coords.latitude.toFixed(2)}, ${location.coords.longitude.toFixed(2)}`,
        },
        trigger: null,
      });
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Mevcut Konumu Al" onPress={getLocation} />
      {coords && (
        <View style={styles.info}>
          <Text style={styles.text}>Enlem: {coords.latitude}</Text>
          <Text style={styles.text}>Boylam: {coords.longitude}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, gap: 16, padding: 20, justifyContent: 'center' },
  info: { marginTop: 20, padding: 15, backgroundColor: '#f0f0f0', borderRadius: 8 },
  text: { fontSize: 16, fontFamily: 'monospace' }
});