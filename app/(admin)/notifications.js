import * as Notifications from 'expo-notifications';
import { doc, getFirestore, setDoc } from 'firebase/firestore';
import { Platform } from 'react-native';

export async function registerForPushNotificationsAsync() {
  let token;

  console.log('Requesting permissions for push notifications...');

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      sound: 'custom_sound.wav',
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }
console.log('Requesting permissions for push notifications...2');
  // Check permissions
  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  let finalStatus = existingStatus;
  if (existingStatus !== 'granted') {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }
  if (finalStatus !== 'granted') {
    alert('Failed to get push token for push notification!');
    return;
  }

  console.log('Requesting permissions for push notifications...before tok');

  // Get the Expo push token
  try {
  token = (await Notifications.getExpoPushTokenAsync()).data;
  console.log('Expo Push Token:', token);
} catch (e) {
  console.error('Error getting Expo Push Token:', e);
  alert('Error getting Expo Push Token: ' + e.message);
  return;
}

  // Now, save this token to Firestore (or Realtime Database)
  // Associate it with your admin's user ID so you know who to send notifications to.
  const db = getFirestore();
  const adminUserId = 'admindata'; // Get the actual admin UID, perhaps from Auth
  console.log('Requesting permissions for push notifications...3');
  await setDoc(doc(db, 'adminTokens', adminUserId), {
    token: token,
    timestamp: new Date(),
    // You might want to add device info here if you have multiple admin devices
  }, { merge: true }); // Use merge to update if the document already exists
  console.log('Successfully registered for push notifications:', token);
  return token;
}