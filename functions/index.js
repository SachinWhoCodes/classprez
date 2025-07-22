const functions = require("firebase-functions/v1");
const admin = require("firebase-admin");
const fetch = require("node-fetch"); // must be v2

admin.initializeApp();
const db = admin.firestore();

exports.notifyAdminOnNewOrder = functions.firestore
  .document("orders/{orderId}")
  .onCreate(async (snap, context) => {
    const order = snap.data();

    // Important: Add a check for adminDoc.exists before trying to access its data()
    const adminDoc = await db.collection("admins").doc("admin1").get();
    if (!adminDoc.exists) {
      console.log("Admin document 'admin1' not found in 'admins' collection.");
      return;
    }

    const pushToken = adminDoc.data()?.expoPushToken;

    if (!pushToken) {
      console.log("No push token found for admin in 'admin1' document.");
      return;
    }

    const message = {
      to: pushToken,
      sound: "custom_sound.wav",
      title: "New Order @Kankane",
      body: `Order by ${order.username} for ₹${order.amount}`,
      channelId: "default",
    };

    try {
      const res = await fetch("https://exp.host/--/api/v2/push/send", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Accept-encoding": "gzip, deflate",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(message),
      });

      const result = await res.json();
      console.log("✅ Notification sent:", result);
      // Consider logging result.data and result.errors for more detailed Expo responses
    } catch (err) {
      console.error("❌ Push error:", err);
    }
  });
