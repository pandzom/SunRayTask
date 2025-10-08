const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


mongoose.connect("mongodb://127.0.0.1:27017/fullstackdb")
  .then(() => console.log(" MongoDB Connected"))
  .catch(err => console.log(err));

const MailSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  repeats: { type: Number, default: 0 }
});

const Mail = mongoose.model("Mail", MailSchema);

app.get("/api/mails", async (req, res) => {
  try {
    const mails = await Mail.find();
    res.json(mails);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

app.post("/api/mails", async (req, res) => {
  try {
    const { emails } = req.body;

    if (!emails || !Array.isArray(emails) || emails.length === 0) {
      return res.status(400).json({ error: "Emails array is required" });
    }

    const forbiddenDomains = ["gmail.com", "yahoo.com", "sunray.dev"];
    const invalidEmails = [];

    const result = [];

    for (let email of emails) {
      const domain = email.split("@")[1]; 
      if (domain && forbiddenDomains.includes(domain.toLowerCase())) {
        invalidEmails.push(email);
        continue; 
      }

      let mail = await Mail.findOne({ email });
      if (mail) {
        mail.repeats += 1;
      } else {
        mail = new Mail({ email, repeats: 1 });
      }
      await mail.save();
      result.push(mail);
    }

    if (invalidEmails.length > 0) {
      return res.status(400).json({
        error: `Some emails contain forbidden domains: ${invalidEmails.join(", ")}`,
      });
    }

    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.delete("/api/mails", async (req, res) => {
  try {
    await Mail.deleteMany({}); 
    res.json({ message: "All emails cleared!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));