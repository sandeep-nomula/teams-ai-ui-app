import axios from 'axios';

// The API call will now be handled by the backend.
// Replace with the actual URL of your backend endpoint
const BACKEND_API_URL = `http://localhost:3001/api/ask-ai`;

// Session management
let currentSessionId = Math.random().toString(36).substring(7);
let lastRequestTime = Date.now();
const SESSION_TIMEOUT = 2 * 60 * 1000; // 2 minutes in milliseconds

const getSessionId = () => {
    const now = Date.now();
    if (now - lastRequestTime > SESSION_TIMEOUT) {
        // Create new session if more than 2 minutes have passed
        currentSessionId = Math.random().toString(36).substring(7);
        console.log('Created new session due to timeout:', currentSessionId);
    }
    lastRequestTime = now;
    return currentSessionId;
};

export const sendQuestionToAI = async (prompt: string): Promise<string> => {
    try {
        const sessionId = getSessionId();
        const response = await fetch(BACKEND_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt, sessionId }),
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        return data.generatedText;
    } catch (error) {
        console.error('Error:', error);
        throw error;
    }
};

export const clearChatHistory = async (): Promise<void> => {
    try {
        const sessionId = currentSessionId;
        await fetch('http://localhost:3001/api/clear-chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ sessionId }),
        });
        // Create new session after clearing
        currentSessionId = Math.random().toString(36).substring(7);
        lastRequestTime = Date.now();
    } catch (error) {
        console.error('Error clearing chat history:', error);
        throw error;
    }
};