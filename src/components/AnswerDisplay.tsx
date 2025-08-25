import React from 'react';
import { QAPair } from '../types';

interface AnswerDisplayProps {
  qaHistory: QAPair[];
}

const AnswerDisplay: React.FC<AnswerDisplayProps> = ({ qaHistory }) => {
  return (
    <div className="answer-display" style={{ padding: '20px' }}>
      <h2 style={{ 
        borderBottom: '2px solid #28a745', 
        paddingBottom: '10px', 
        marginBottom: '20px',
        color: '#333'
      }}>Answers</h2>
      {qaHistory.length > 0 ? (
        [...qaHistory].reverse().map((item, index) => {
          const answerNumber = qaHistory.length - index;
          return (
            <div key={index} style={{
              marginBottom: '20px',
              padding: '15px',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              backgroundColor: '#fff',
              border: '1px solid #e0e0e0'
            }}>
              <strong style={{ color: '#28a745' }}>Answer {answerNumber}:</strong>
              <p style={{ 
                margin: '5px 0 0 0',
                fontSize: '16px',
                lineHeight: '1.5',
                color: '#333',
                whiteSpace: 'pre-wrap'
              }}>{item.answer}</p>
            </div>
          );
        })
      ) : (
        <p style={{ 
          textAlign: 'center', 
          color: '#666',
          fontSize: '16px',
          marginTop: '20px'
        }}>No answers yet.</p>
      )}
    </div>
  );
};

export default AnswerDisplay;