// --------------------- Chatbot ---------------------
function toggleChat() {
  const chatbox = document.getElementById('chatbox');
  chatbox.style.display = (chatbox.style.display === 'flex') ? 'none' : 'flex';
}

function sendMessage() {
  const userInput = document.getElementById('userInput').value.trim();
  const messages = document.getElementById('messages');
  if (!userInput) return;

  const userMsg = document.createElement('div');
  userMsg.classList.add('user');
  userMsg.textContent = userInput;
  messages.appendChild(userMsg);

  const botMsg = document.createElement('div');
  botMsg.classList.add('bot');

  const inputLower = userInput.toLowerCase();
  if (inputLower.includes('help')) {
    botMsg.textContent = "If you're in danger, call 112 (India's Emergency Helpline). Stay calm and get to a safe area.";
  } else if (inputLower.includes('tip')) {
    botMsg.textContent = "Always share your live location with a trusted contact and avoid isolated routes.";
  } else if (inputLower.includes('self defense') || inputLower.includes('defense')) {
    botMsg.textContent = "🥋 Self-Defense Tip: Learn basic moves like wrist releases, knee strikes, and using everyday objects for protection. Watch tutorials in the Awareness section.";
} 
else if (inputLower.includes('laws') || inputLower.includes('rights')) {
    botMsg.textContent = "⚖️ Know Your Rights: Women are protected under laws like POCSO, Domestic Violence Act, and more. Learn details in the 'Know Your Rights' section.";
} 
else if (inputLower.includes('location')) {
    botMsg.textContent = "📍 You can share or check your current location using the 'Show My Location' button in the NGO Map section.";
} 
else if (inputLower.includes('quiz')) {
    botMsg.textContent = "📝 Test yourself! Start the Women Safety Awareness Quiz to check your knowledge on safety measures.";
} 
else if (inputLower.includes('helpline')) {
    botMsg.textContent = "📞 Helplines: Call 1091 (Women Helpline) or 112 (Emergency) in India if you need urgent help.";
} 
else {
    botMsg.textContent = "👋 Hi! You can ask me about 'safety tip', 'emergency help', 'NGO info', 'self-defense', 'laws & rights', 'quiz', or 'location'. I'm here to guide you!";
}

 

  messages.appendChild(botMsg);
  document.getElementById('userInput').value = '';
  messages.scrollTop = messages.scrollHeight;
}

// --------------------- Location ---------------------
function getLocation() {
  if (navigator.geolocation) {
    document.getElementById("locationInfo").innerHTML = "📍 Getting your location...";
    navigator.geolocation.getCurrentPosition(showPosition, showError, { enableHighAccuracy: true });
  } else {
    alert("Geolocation is not supported by this browser.");
  }
}

function showPosition(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  // Update map
  const mapFrame = document.getElementById("mapFrame");
  mapFrame.src = `https://www.google.com/maps?q=${lat},${lon}&output=embed`;

  // Display coordinates
  const info = document.getElementById("locationInfo");
  info.innerHTML = `✅ Location found!<br>Latitude: ${lat.toFixed(4)}, Longitude: ${lon.toFixed(4)}`;

  // Create shareable Google Maps link
  const shareURL = `https://www.google.com/maps?q=${lat},${lon}`;
  const shareLink = document.getElementById("shareLink");
  shareLink.href = shareURL;

  // Show share button
  document.getElementById("shareSection").style.display = "block";
}

function showError(error) {
  const info = document.getElementById("locationInfo");
  switch (error.code) {
    case error.PERMISSION_DENIED:
      info.innerHTML = "❌ Permission denied. Please allow access to your location.";
      break;
    case error.POSITION_UNAVAILABLE:
      info.innerHTML = "⚠️ Location unavailable. Try refreshing or check GPS/network connection.";
      break;
    case error.TIMEOUT:
      info.innerHTML = "⏱️ Request timed out. Please try again.";
      break;
    default:
      info.innerHTML = "❌ An unknown error occurred.";
  }
}


// Send message when Enter is pressed
document.getElementById('userInput').addEventListener('keydown', function(event) {
  if (event.key === 'Enter') {
    sendMessage();
  }
});
