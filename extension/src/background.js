// Listen for messages from content script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'permissionDenied') {
    // Notify popup about permission denial
    chrome.storage.local.set({ isListening: false });
  }
});