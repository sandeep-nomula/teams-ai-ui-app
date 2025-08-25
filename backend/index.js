// server.js (or an API route file)
require('dotenv').config(); // Load environment variables from .env
const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const cors = require('cors'); // Import the cors middleware

const app = express();
const port = process.env.PORT || 3001; // Use port 3001 for the backend

app.use(cors()); // Use cors middleware to allow cross-origin requests
app.use(express.json()); // Enable JSON body parsing

// Initialize Gemini API client (API key from environment variable)
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }); // Or other models

// Store chat sessions
const chatSessions = new Map();

// WebSocket connections
let wsConnections = new Set();

// Create WebSocket server
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 3002 });

wss.on('connection', (ws) => {
  wsConnections.add(ws);
  
  ws.on('close', () => {
    wsConnections.delete(ws);
  });
});

// Endpoint to receive questions from the Chrome extension
app.post('/api/receive-question', async (req, res) => {
  const { question } = req.body;
  
  if (!question) {
    return res.status(400).json({ error: 'Question is required.' });
  }

  try {
    // Get or create chat for default session
    let chat = chatSessions.get('default');
    if (!chat) {
      chat = model.startChat({
        history: [],
        generationConfig: {
          maxOutputTokens: 1000,
        },
      });
      chatSessions.set('default', chat);
    }

    // Get AI response
    const result = await chat.sendMessage(question);
    const answer = result.response.text();

    // Broadcast the Q&A to all connected WebSocket clients
    const message = JSON.stringify({ type: 'newQA', question, answer });
    wsConnections.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Error processing question:', error);
    res.status(500).json({ error: 'Failed to process question.' });
  }
});

app.post('/api/ask-ai', async (req, res) => {
  const { prompt, sessionId = 'default' } = req.body;

  console.log('Received prompt:', prompt);

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required.' });
  }

  try {
    // Get or create chat for this session
    let chat = chatSessions.get(sessionId);
    if (!chat) {
      chat = model.startChat({
        history: [],
        generationConfig: {
          maxOutputTokens: 1000,
        },
      });
      chatSessions.set(sessionId, chat);
    }

    // Send message and get response
    const result = await chat.sendMessage(prompt);
    const generatedText = result.response.text();

    res.json({ generatedText });
  } catch (error) {
    console.error('Gemini API error:', error);
    res.status(500).json({ error: 'Failed to generate content from Gemini API.' });
  }
});

// Endpoint to clear chat history
app.post('/api/clear-chat', (req, res) => {
  const { sessionId = 'default' } = req.body;
  chatSessions.delete(sessionId);
  res.json({ message: 'Chat history cleared successfully' });
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});