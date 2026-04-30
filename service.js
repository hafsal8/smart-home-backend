const express = require("express");
const admin = require("firebase-admin");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Firebase setup
const serviceAccount = JSON.parse(process.env.FIREBASE_KEY);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://smart-home-2d66c-default-rtdb.firebaseio.com"
});

const db = admin.database();

// Test route
app.get("/", (req, res) => {
  res.send("Backend + Firebase Running 🚀");
});

// Control all relays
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

// Get relay status
app.get("/status/:relay", async (req, res) => {
  const relay = req.params.relay;

  const snapshot = await db.ref(relay).once("value");

  res.json({
    relay,
    state: snapshot.val()
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});