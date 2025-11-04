require("dotenv").config({ path: __dirname + "/.env" });
const functions = require("firebase-functions/v2");
const admin = require("firebase-admin");
const cors = require("cors")({ origin: true });
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize Firebase Admin
if (!admin.apps.length) admin.initializeApp();

// ✅ Load the Gemini key from environment OR Firebase config
const geminiKey =
  process.env.GEMINI_KEY || functions.config().gemini?.key;

console.log("Gemini key loaded?", geminiKey ? "✅ Yes" : "❌ No key found");

const genAI = new GoogleGenerativeAI(geminiKey);

exports.sendMessage = functions.https.onRequest((req, res) => {
  cors(req, res, async () => {
    try {
      console.log("Incoming request:", req.method, req.body);

      const message = req.body.message;
      if (!message) {
        console.error("Missing message in request body");
        return res.status(400).json({ error: "Missing message" });
      }

      const model = genAI.getGenerativeModel({
        model: "models/gemini-2.5-flash", // ✅ verified available model
      });

      console.log("Sending prompt to Gemini API...");
      const result = await model.generateContent(message);

      const text = result.response.text();
      console.log("Gemini replied:", text);

      res.json({ reply: text });
    } catch (err) {
      console.error("🔥 Full AI error:", err);
      res
        .status(500)
        .json({ error: err.message, stack: err.stack, type: err.name });
    }
  });
});
