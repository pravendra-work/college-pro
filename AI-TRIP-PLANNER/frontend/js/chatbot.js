const chatMessages = document.getElementById('chatMessages');
let isLoading = false;

function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function appendMsg(content, role = 'ai') {
  const div = document.createElement('div');
  div.className = `msg ${role}`;
  div.innerHTML = `
    <div class="msg-bubble">${content}</div>
    <div class="msg-time">${getTime()}</div>
  `;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  return div;
}

function showTyping() {
  const div = document.createElement('div');
  div.className = 'msg ai typing';
  div.id = 'typingIndicator';
  div.innerHTML = `<div class="msg-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTyping() {
  document.getElementById('typingIndicator')?.remove();
}

async function sendMessage() {
  const input = document.getElementById('userInput');
  const msg   = input.value.trim();
  if (!msg || isLoading) return;

  isLoading = true;
  document.getElementById('sendBtn').disabled = true;
  input.value = '';
  input.style.height = 'auto';

  appendMsg(msg.replace(/\n/g, '<br>'), 'user');
  showTyping();

  try {
    const res = await fetch('http://localhost:5000/api/chatbot/message', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: msg })
    });
    const data = await res.json();
    removeTyping();
    if (!res.ok) throw new Error(data.message || 'No response');
    appendMsg(data.reply.replace(/\n/g, '<br>'), 'ai');
  } catch (err) {
    removeTyping();
    appendMsg("Sorry, I'm having trouble connecting right now. Please try again later.", 'ai');
  }

  isLoading = false;
  document.getElementById('sendBtn').disabled = false;
  input.focus();
}

function quickPrompt(text) {
  document.getElementById('userInput').value = text;
  sendMessage();
}

function clearChat() {
  chatMessages.innerHTML = `
    <div class="msg ai">
      <div class="msg-bubble">👋 Chat cleared! How can I help you plan your next trip?</div>
      <div class="msg-time">${getTime()}</div>
    </div>
  `;
}

function handleKey(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
}

function autoResize(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 140) + 'px';
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}
