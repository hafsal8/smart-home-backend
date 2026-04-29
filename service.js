const express = require("express");
const admin = require("firebase-admin");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Firebase init
const serviceAccount = require("./serviceAccountKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: "https://YOUR_PROJECT_ID.firebaseio.com"
});

const db = admin.database();

// Test route
app.get("/", (req, res) => {
  res.send("Backend Running 🚀");
});

// 🔥 CONTROL RELAY (MAIN API)
app.post("/relay", async (req, res) => {
  const { relay, state } = req.body;

  try {
    await db.ref(relay).set(state);

    res.json({
      success: true,
      message: `${relay} turned ${state}`
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// OPTIONAL: get status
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