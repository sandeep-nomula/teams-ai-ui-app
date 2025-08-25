import React, { useEffect, useState, useRef } from 'react';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { sendQuestionToAI } from '../services/aiService';

interface QuestionListenerProps {
    onNewAnswer: (question: string, answer: string) => void;
}

const QuestionListener: React.FC<QuestionListenerProps> = ({ onNewAnswer }) => {
    const { transcript, isListening, startListening, stopListening, resetTranscript } = useSpeechRecognition();
    const [answer, setAnswer] = useState<string | null>(null);
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const [processedTranscript, setProcessedTranscript] = useState<string>('');
    const [showSessionNotice, setShowSessionNotice] = useState(false);

    useEffect(() => {
        if (transcript && transcript !== processedTranscript) {
            // Clear any existing timeout
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }

            // Set a new timeout to process the transcript after 1.5 seconds of silence
            timeoutRef.current = setTimeout(() => {
                setProcessedTranscript(transcript);
                const prevSessionId = localStorage.getItem('currentSessionId');
                
                sendQuestionToAI(transcript)
                    .then(aiAnswer => {
                        const currentSessionId = localStorage.getItem('currentSessionId');
                        if (prevSessionId && currentSessionId && prevSessionId !== currentSessionId) {
                            setShowSessionNotice(true);
                            setTimeout(() => setShowSessionNotice(false), 5000); // Hide after 5 seconds
                        }
                        setAnswer(aiAnswer);
                        onNewAnswer(transcript, aiAnswer);
                        resetTranscript(); // Clear the transcript after processing
                    })
                    .catch(error => {
                        console.error('Error getting AI answer:', error);
                        const errorMessage = 'Error getting answer.';
                        setAnswer(errorMessage);
                        onNewAnswer(transcript, errorMessage);
                        resetTranscript(); // Clear the transcript after error
                    });
            }, 1500); // 1.5 seconds delay
        }
    }, [transcript, onNewAnswer, processedTranscript, resetTranscript]);

    useEffect(() => {
        startListening();
        return () => {
            stopListening();
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div style={{ padding: '20px' }}>
            {showSessionNotice && (
                <div style={{
                    padding: '10px',
                    marginBottom: '15px',
                    backgroundColor: '#fff3cd',
                    border: '1px solid #ffeeba',
                    borderRadius: '4px',
                    color: '#856404'
                }}>
                    New conversation started due to 2 minutes of inactivity
                </div>
            )}
            
            <h2 style={{ 
                borderBottom: '2px solid #007FFF', 
                paddingBottom: '10px', 
                marginBottom: '20px',
                color: '#333'
            }}>Voice Recognition</h2>
            
            <div style={{
                padding: '15px',
                borderRadius: '8px',
                backgroundColor: isListening ? '#e8f5e9' : '#fff3e0',
                border: '1px solid ' + (isListening ? '#a5d6a7' : '#ffcc80'),
                marginBottom: '20px',
                textAlign: 'center',
                transition: 'all 0.3s ease'
            }}>
                {isListening ? (
                    <p style={{ 
                        color: '#2e7d32',
                        margin: 0,
                        fontSize: '16px',
                        fontWeight: 500
                    }}>
                        🎤 Listening for questions...
                    </p>
                ) : (
                    <p style={{ 
                        color: '#e65100',
                        margin: 0,
                        fontSize: '16px',
                        fontWeight: 500
                    }}>
                        🔇 Click to start listening
                    </p>
                )}
            </div>

            {transcript && (
                <div style={{
                    padding: '15px',
                    borderRadius: '8px',
                    backgroundColor: '#f5f5f5',
                    border: '1px solid #e0e0e0',
                    marginBottom: '20px'
                }}>
                    <strong style={{ color: '#007FFF' }}>Current Question:</strong>
                    <p style={{ 
                        margin: '5px 0 0 0',
                        fontSize: '16px',
                        lineHeight: '1.5',
                        color: '#333'
                    }}>{transcript}</p>
                </div>
            )}
        </div>
    );
};

export default QuestionListener;