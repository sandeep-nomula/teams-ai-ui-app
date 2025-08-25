import { useEffect, useState } from 'react';

export const useSpeechRecognition = () => {
    const [transcript, setTranscript] = useState('');
    const [isListening, setIsListening] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
        recognition.continuous = true;
        recognition.interimResults = true;

        recognition.onresult = (event) => {
            // Get only the last result (most recent transcript)
            const lastResult = event.results[event.results.length - 1];
            if (lastResult.isFinal) {
                setTranscript(lastResult[0].transcript);
            }
        };

        recognition.onerror = (event) => {
            setError(event.error);
        };

        if (isListening) {
            recognition.start();
        } else {
            recognition.stop();
        }

        return () => {
            recognition.stop();
        };
    }, [isListening]);

    const resetTranscript = () => {
        setTranscript('');
    };

    const startListening = () => {
        setTranscript('');
        setIsListening(true);
    };

    const stopListening = () => {
        setIsListening(false);
    };

    return { transcript, isListening, error, startListening, stopListening, resetTranscript };
};

export default useSpeechRecognition;