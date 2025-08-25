document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.getElementById('toggleListening');
  const statusDiv = document.getElementById('status');
  let isListening = false;

  // Check current state
  chrome.storage.local.get(['isListening'], (result) => {
    isListening = result.isListening || false;
    updateUI();
  });

  toggleButton.addEventListener('click', () => {
    isListening = !isListening;
    chrome.storage.local.set({ isListening });
    
    // Send message to content script
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { action: isListening ? 'startListening' : 'stopListening' });
    });

    updateUI();
  });

  function updateUI() {
    toggleButton.textContent = isListening ? 'Stop Listening' : 'Start Listening';
    statusDiv.textContent = isListening ? 'Listening for questions...' : 'Not listening';
    statusDiv.className = `status ${isListening ? 'listening' : 'not-listening'}`;
  }
});