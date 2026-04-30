const express = require("express");
const admin = require("firebase-admin");

const app = express();
app.use(express.json());

// Firebase setup
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://smart-home-2d66c-default-rtdb.firebaseio.com"
});
const db = admin.database();

// Test route
app.get("/", (req, res) => {
  res.send("Backend + Firebase Running 🚀");
});

// 🔥 CONTROL RELAY
app.post("/all-relays", async (req, res) => {
  const data = req.body;

  try {
    await db.ref("/").update(data);

    res.json({
      success: true,
      message: "All relays updated"
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET relay status
app.get("/status/:relay", async (req, res) => {
  const relay = req.params.relay;

  const snapshot = await db.ref(relay).once("value");

  res.json({
    relay,
    state: snapshot.val()
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});