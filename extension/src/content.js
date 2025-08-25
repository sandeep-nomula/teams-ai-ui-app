let recognition = null;
const APP_URL = 'http://localhost:3000'; // Your React app URL

function initializeSpeechRecognition() {
  if (!recognition) {
    recognition = new webkitSpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = function(event) {
      const lastResult = event.results[event.results.length - 1];
      if (lastResult.isFinal) {
        const question = lastResult[0].transcript;
        // Send the question to the React app
        fetch(`${APP_URL}/api/receive-question`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ question })
        }).catch(console.error);
      }
    };

    recognition.onerror = function(event) {
      console.error('Speech recognition error:', event.error);
      if (event.error === 'not-allowed') {
        chrome.runtime.sendMessage({ action: 'permissionDenied' });
      }
    };
  }
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'startListening') {
    initializeSpeechRecognition();
    if (recognition) {
      recognition.start();
    }
  } else if (message.action === 'stopListening') {
    if (recognition) {
      recognition.stop();
    }
  }
});