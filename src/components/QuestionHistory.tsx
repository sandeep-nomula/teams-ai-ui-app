import React from 'react';
import { QAPair } from '../types';

interface QuestionHistoryProps {
  qaHistory: QAPair[];
}

const QuestionHistory: React.FC<QuestionHistoryProps> = ({ qaHistory }) => {
  return (
    <div className="question-history" style={{ padding: '20px' }}>
      <h2 style={{ 
        borderBottom: '2px solid #007FFF', 
        paddingBottom: '10px', 
        marginBottom: '20px',
        color: '#333'
      }}>Question History</h2>
      {qaHistory.length > 0 ? (
        [...qaHistory].reverse().map((item, index) => {
          const questionNumber = qaHistory.length - index;
          return (
            <div key={index} style={{
              marginBottom: '15px',
              padding: '15px',
              borderRadius: '8px',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
              backgroundColor: '#f8f9fa',
              border: '1px solid #e0e0e0'
            }}>
              <strong style={{ color: '#007FFF' }}>Question {questionNumber}:</strong>
              <p style={{ 
                margin: '5px 0 0 0',
                fontSize: '16px',
                lineHeight: '1.5',
                color: '#333'
              }}>{item.question}</p>
            </div>
          );
        })
      ) : (
        <p style={{ 
          textAlign: 'center', 
          color: '#666',
          fontSize: '16px',
          marginTop: '20px'
        }}>No questions asked yet.</p>
      )}
    </div>
  );
};

export default QuestionHistory;