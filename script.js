// Get DOM elements
const messagesDiv = document.getElementById('messages');
const questionInput = document.getElementById('questionInput');
const askBtn = document.getElementById('askBtn');

// Function to add a message to the chat
function addMessage(text, type = 'sent') {
  const messageDiv = document.createElement('div');
  messageDiv.classList.add('message', type);
  messageDiv.textContent = text;
  messagesDiv.appendChild(messageDiv);

  // Scroll to the bottom of the chat
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Function to fetch AI response
async function fetchAIResponse(question) {
  const apiKey = 'YOUR_OPENAI_API_KEY'; // Replace with your API key
  const endpoint = 'https://api.openai.com/v1/chat/completions';

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: question }],
    }),
  });

  const data = await response.json();
  return data.choices[0].message.content;
}

// Handle ask button click
askBtn.addEventListener('click', async () => {
  const questionText = questionInput.value.trim();

  if (questionText) {
    // Add the user's question
    addMessage(questionText, 'sent');

    // Fetch and add the AI's response
    addMessage('Thinking...', 'received');
    const aiResponse = await fetchAIResponse(questionText);
    // Replace "Thinking..." with the actual response
    messagesDiv.lastChild.textContent = aiResponse;

    // Clear the input
    questionInput.value = '';
  }
});

// Handle "Enter" key press
questionInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    askBtn.click();
  }
});