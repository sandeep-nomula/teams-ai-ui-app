import React, { useState, useCallback, useEffect } from 'react';
import QuestionListener from './QuestionListener';
import AnswerDisplay from './AnswerDisplay';
import QuestionHistory from './QuestionHistory';
import { clearChatHistory } from '../services/aiService';

// Define a type for a question-answer pair
interface QAPair {
    question: string;
    answer: string;
}

const App: React.FC = () => {
    // State to store the list of question-answer pairs
    const [qaHistory, setQaHistory] = useState<QAPair[]>([]);
    const [ws, setWs] = useState<WebSocket | null>(null);

    // Initialize WebSocket connection
    useEffect(() => {
        const websocket = new WebSocket('ws://localhost:3002');
        
        websocket.onopen = () => {
            console.log('Connected to WebSocket server');
        };

        websocket.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (data.type === 'newQA') {
                addQAPair(data.question, data.answer);
            }
        };

        websocket.onerror = (error) => {
            console.error('WebSocket error:', error);
        };

        websocket.onclose = () => {
            console.log('Disconnected from WebSocket server');
            // Attempt to reconnect after 5 seconds
            setTimeout(() => {
                setWs(null);
            }, 5000);
        };

        setWs(websocket);

        return () => {
            websocket.close();
        };
    }, []);

    // Callback function to add a new question-answer pair
    const addQAPair = useCallback((question: string, answer: string) => {
        setQaHistory(prevHistory => {
            // Check if this QA pair already exists to prevent duplicates
            const exists = prevHistory.some(
                qa => qa.question === question && qa.answer === answer
            );
            if (exists) return prevHistory;
            return [...prevHistory, { question, answer }];
        });
    }, []);

    // Clear chat history
    const handleClearHistory = async () => {
        try {
            await clearChatHistory();
            setQaHistory([]);
        } catch (error) {
            console.error('Failed to clear chat history:', error);
        }
    };

    return (
        <div style={{ 
            display: 'flex', 
            height: '100vh',
            backgroundColor: '#f0f2f5'
        }}>
            {/* Left panel: Questions */}
            <div style={{ 
                flex: 1, 
                margin: '20px',
                backgroundColor: 'white',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                overflowY: 'auto',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <div style={{
                    padding: '20px',
                    borderBottom: '1px solid #eee',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <h1 style={{
                        margin: 0,
                        color: '#1a73e8',
                        fontSize: '24px'
                    }}>Teams AI Assistant</h1>
                    <button 
                        onClick={handleClearHistory}
                        style={{
                            padding: '8px 16px',
                            backgroundColor: '#f44336',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            fontSize: '14px'
                        }}
                    >
                        Clear History
                    </button>
                </div>
                {/* Pass the callback to QuestionListener */}
                <QuestionListener onNewAnswer={addQAPair} />
                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {/* Pass the history to QuestionHistory */}
                    <QuestionHistory qaHistory={qaHistory} />
                </div>
            </div>

            {/* Right panel: Answers */}
            <div style={{ 
                flex: 1,
                margin: '20px',
                marginLeft: '0',
                backgroundColor: 'white',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                overflowY: 'auto'
            }}>
                {/* Pass the history to AnswerDisplay */}
                <AnswerDisplay qaHistory={qaHistory} />
            </div>
        </div>
    );
};

export default App;