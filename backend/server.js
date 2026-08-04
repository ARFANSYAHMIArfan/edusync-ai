const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: "EduSync AI Backend is running smoothly!" });
});

// Laluan untuk terima permintaan dari Frontend dan hantar ke FastAPI
app.post('/api/generate', async (req, res) => {
  try {
    const { prompt } = req.body;
    
    // Hantar permintaan ke FastAPI AI Service
    const aiResponse = await axios.post('http://127.0.0.1:8000/generate', {
      prompt: prompt
    });

    res.json({
      status: "success",
      data: aiResponse.data
    });
  } catch (error) {
    console.error("Error connecting to AI service:", error.message);
    res.status(500).json({ error: "Failed to communicate with AI Service" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});