import { API_BASE_URL } from '../config';

export function AgentWidget() {
  return `
    <!-- Large Horizontal Dashboard Container -->
    <div class="relative w-full max-w-[1100px] h-[700px] rounded-2xl overflow-hidden shadow-2xl border border-brand-gold/10 flex bg-[#0a0a0a] mx-auto my-8 font-sans">
      
      <img src="/bg-aureeq-option3-seamless.png" class="absolute inset-0 w-full h-full object-cover opacity-70 z-0" alt="Background" />
      


      <!-- Luxury Gradient Overlays -->
      <div class="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/20 pointer-events-none z-10"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 pointer-events-none z-10"></div>
      
      <!-- 1. Left Side: Chat Interface (Full width for scrollbar) -->
      <div class="w-full flex flex-col relative z-30 pointer-events-none">
        <!-- Header (Back to pointer-events-auto for interactions) -->
        <div class="h-14 flex items-center justify-between px-6 bg-black/20 backdrop-blur-sm border-b border-white/5 pointer-events-auto relative">
          <img src="/aureeq-logo-text.png" class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-[88px] object-contain opacity-90" alt="Aureeq" />
          <div class="flex items-center gap-3">
            <span class="text-white font-medium text-sm tracking-wide">Aureeq Assistant</span>
          </div>
          <!-- Logout / Reset Identity Button -->
          <button id="logout-btn" class="text-white/50 hover:text-red-400 transition-colors z-50 pointer-events-auto" title="Reset Identity">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
          </button>
        </div>

        <!-- Chat Messages Area (Full width, pointer-events-auto) -->
        <style>
          #chat-messages::-webkit-scrollbar {
            width: 4px;
          }
          #chat-messages::-webkit-scrollbar-track {
            background: transparent;
          }
          #chat-messages::-webkit-scrollbar-thumb {
            background: rgba(212, 175, 55, 0.3);
            border-radius: 10px;
          }
          #chat-messages::-webkit-scrollbar-thumb:hover {
            background: rgba(212, 175, 55, 0.6);
          }
        </style>
        <div class="flex-1 overflow-y-auto p-8 pr-[30%] flex flex-col gap-6 scroll-smooth pointer-events-auto" id="chat-messages">
          <!-- AI Welcome Message -->
          <div class="animate-fade-in group max-w-[85%]">
             <div class="bg-brand-gold text-black text-[11px] font-bold px-4 py-1 rounded-t-xl w-full tracking-[0.2em] uppercase">
               Aureeq
             </div>
             <div class="bg-[#1a1a1a] border-x border-b border-white/5 text-slate-100 text-[15px] px-5 py-3 rounded-b-xl shadow-2xl leading-[1.5] font-normal font-inter">
               Hello I am AUREEQ your personal assistant, How may I help you today?
             </div>
          </div>
        </div>

        <!-- Footer: Input Area (Pointer-events-auto) -->
        <div class="h-24 px-8 pb-6 flex items-end gap-3 z-30 pointer-events-auto pr-[30%]">
          <button id="mic-btn" class="hidden w-12 h-12 rounded-xl bg-brand-black/40 border border-brand-gold/20 flex items-center justify-center text-brand-gold hover:bg-brand-gold hover:text-black transition-all group shrink-0 backdrop-blur-md">
            <svg id="mic-icon" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 3.01-2.55 5.5-5.5 5.5S6 14.01 6 11H4c0 3.53 2.61 6.43 6 6.92V21h4v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/></svg>
          </button>

          <div class="flex-1 relative">
            <input id="chat-input" type="text" placeholder="Write message here..." 
              class="w-full bg-brand-black/60 border border-white/10 rounded-xl h-12 px-5 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-brand-gold/40 transition-colors shadow-2xl backdrop-blur-md" />
          </div>

          <button id="send-btn" class="w-12 h-12 rounded-xl bg-brand-gold/80 flex items-center justify-center shadow-lg shadow-brand-gold/20 hover:bg-brand-gold transition-all group shrink-0 backdrop-blur-md">
            <svg class="w-5 h-5 text-black group-hover:translate-x-0.5 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
          </button>
        </div>
      </div>

      <!-- 2. Right Side: Avatar (30% absolute) -->
      <div class="absolute top-0 right-0 bottom-0 w-[30%] overflow-hidden flex flex-col z-20 pointer-events-none">
        <!-- 3D Canvas Container -->
        <div class="absolute inset-0 flex items-end justify-center pointer-events-none translate-y-12">
          <canvas id="avatar-canvas" class="w-full h-full object-contain pointer-events-none"></canvas>
        </div>
      </div>

      <!-- 3. Mandatory Onboarding Modal -->
      <div id="onboarding-modal" class="absolute inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center hidden">
        <div class="max-w-[400px] w-full bg-[#111] border border-brand-gold/20 rounded-2xl p-8 shadow-[0_0_50px_rgba(212,175,55,0.15)] animate-fade-in">
          <div class="text-center mb-6">
            <div class="text-brand-gold text-4xl font-black mb-2 tracking-tighter">AUREEQ</div>
            <p class="text-white/60 text-xs tracking-[0.2em] font-bold uppercase">Sales Strategist Onboarding</p>
          </div>
          
          <div class="space-y-4">
            <div>
              <label class="block text-brand-gold/60 text-[10px] font-bold uppercase tracking-widest mb-1 ml-1 text-left">Full Name</label>
              <input id="ob-name" type="text" placeholder="Enter your name" class="w-full bg-white/5 border border-white/10 rounded-xl h-12 px-5 text-white text-sm focus:outline-none focus:border-brand-gold/40 transition-all shadow-inner" />
            </div>
            <div>
              <label class="block text-brand-gold/60 text-[10px] font-bold uppercase tracking-widest mb-1 ml-1 text-left">Email Address</label>
              <input id="ob-email" type="email" placeholder="email@example.com" class="w-full bg-white/5 border border-white/10 rounded-xl h-12 px-5 text-white text-sm focus:outline-none focus:border-brand-gold/40 transition-all shadow-inner" />
            </div>
            
            <button id="ob-submit" class="w-full h-12 bg-brand-gold text-black font-black text-sm rounded-xl shadow-lg shadow-brand-gold/20 hover:scale-[1.02] active:scale-[0.98] transition-all uppercase tracking-widest mt-4">
              Access Strategist
            </button>
          </div>
          
          <p class="text-white/30 text-[9px] text-center mt-6 uppercase tracking-tight">Your data is synced securely to the Aureeq persistence layer.</p>
        </div>
      </div>

    </div>
  `;
}

export function setupAgentInteraction(avatarRenderer) {
  // Session is now persisted across reloads
  // localStorage.removeItem('aureeq_user_name');
  // localStorage.removeItem('aureeq_user_email');

  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('send-btn');
  const messagesContainer = document.getElementById('chat-messages');

  // Logic for Logout Button
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      if (confirm("Reset identiy and show onboarding again?")) {
        localStorage.removeItem('aureeq_user_name');
        localStorage.removeItem('aureeq_user_email');
        localStorage.removeItem('aureeq_user_prefs');
        location.reload(); // Reload to trigger onboarding check
      }
    });
  }

  if (!input || !sendBtn) return;

  const addMessage = (text, isUser = false) => {
    const div = document.createElement('div');
    div.className = "animate-fade-in mb-4";
    const id = isUser ? null : `ai-msg-${Date.now()}`;
    if (id) div.id = id;

    if (isUser) {
      div.innerHTML = `
                <div class="flex justify-end">
                    <div class="max-w-[85%]">
                        <div class="bg-[#1a1a1a] text-white text-[11px] font-bold px-4 py-1 rounded-t-xl w-full tracking-[0.2em] uppercase">
                            User
                        </div>
                        <div class="bg-brand-gold text-black text-[15px] px-5 py-3 rounded-b-xl shadow-2xl leading-[1.5] font-normal font-inter">
                            ${text}
                        </div>
                    </div>
                </div>
            `;
    } else {
      div.innerHTML = `
                <div class="max-w-[85%]">
                  <div class="bg-brand-gold text-black text-[11px] font-bold px-4 py-1 rounded-t-xl w-full tracking-[0.2em] uppercase">
                      Aureeq
                  </div>
                  <div class="bg-[#1a1a1a] border-x border-b border-white/5 text-slate-100 text-[15px] px-5 py-3 rounded-b-xl shadow-2xl leading-[1.5] font-normal font-inter msg-content">
                      ${text}
                  </div>
                </div>
            `;
    }
    messagesContainer.appendChild(div);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    return div;
  };

  // --- User Identity Management ---
  const getStoredUser = () => {
    return {
      name: localStorage.getItem('aureeq_user_name') || 'Guest',
      email: localStorage.getItem('aureeq_user_email') || null,
      preferences: localStorage.getItem('aureeq_user_prefs') || ''
    };
  };

  const detectUserIdentity = (message) => {
    const nameMatch = message.match(/my name is ([\w']+[\s\w']{0,20})/i) ||
      message.match(/\bi am (?!really|hungry|starving|tired|bored|cold|hot|full|stuffed|ready|waiting|looking|searching|here|just|checking|new|testing|allergic|asking|wondering|trying)([\w']+[\s\w']{0,20})/i) ||
      message.match(/call me ([\w']+[\s\w']{0,20})/i);

    const emailMatch = message.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i);

    if (nameMatch && nameMatch[1]) {
      const name = nameMatch[1].trim();
      // Basic validation: 1-3 words
      if (name.split(/\s+/).length <= 3) {
        localStorage.setItem('aureeq_user_name', name);
        console.log("Identity Detected: Name =", name);
      }
    }

    if (emailMatch && emailMatch[1]) {
      const email = emailMatch[1].trim().toLowerCase();
      localStorage.setItem('aureeq_user_email', email);
      console.log("Identity Detected: Email =", email);
    }
  };

  let isVoiceInputSource = false;

  const handleSend = async () => {
    const text = input.value.trim();
    if (!text) return;

    const wasVoice = isVoiceInputSource;
    isVoiceInputSource = false; // Reset for next message

    // Detect Identity before sending
    detectUserIdentity(text);

    // Ensure AudioContext is resumed on first interaction
    if (avatarRenderer && avatarRenderer.audioCtx.state === 'suspended') {
      avatarRenderer.audioCtx.resume();
    }

    // 1. Show User Message
    addMessage(text, true);
    input.value = '';
    console.log("Input box cleared.");

    // 2. Prepare Payload
    const userData = getStoredUser();
    const payload = {
      message: text,
      user_id: userData.email || userData.name,
      user_metadata: userData
    };

    // 2. Show "Thinking" status
    const loadingId = 'loading-' + Date.now();
    const loadingDiv = document.createElement('div');
    loadingDiv.id = loadingId;
    loadingDiv.className = "animate-pulse mb-4";
    loadingDiv.innerHTML = `
        <div class="bg-brand-gold/10 text-brand-gold text-[10px] font-bold px-3 py-1 rounded-t-lg w-fit tracking-[0.2em] mb-1 opacity-70 uppercase">
            Aureeq is thinking
        </div>
        <div class="bg-white/5 border border-white/5 text-slate-400 text-sm p-4 rounded-b-lg rounded-tr-lg shadow-sm w-fit">
            <div class="flex gap-1">
                <span class="animate-bounce">.</span>
                <span class="animate-bounce" style="animation-delay: 0.2s">.</span>
                <span class="animate-bounce" style="animation-delay: 0.4s">.</span>
            </div>
        </div>
    `;
    messagesContainer.appendChild(loadingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    console.log("Starting stream request to brain...");

    // --- NEW: Smart Context Assembly ---
    import('../lib/salesAgent').then(async ({ SalesAgent }) => {

      // 1. Extract Info (Live update of local state)
      SalesAgent.extractUserInfo(text);
      const updatedUser = getStoredUser(); // Refresh after extraction

      // 2. Build Context
      const context = await SalesAgent.assembleContext(text, updatedUser);

      const payload = {
        message: text,
        user_id: updatedUser.email || updatedUser.name,
        user_metadata: updatedUser,
        context: context // Send assembled context
      };

      const res = await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (loadingDiv) loadingDiv.remove();
      // Continue with stream reading...
      // We need to wrap the rest of the logic here or restructure slightly.
      // For least disruption, we will handle the response processing here.

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let aiMsgDiv = addMessage("Aureeq is thinking...");
      const contentEl = aiMsgDiv.querySelector('.msg-content');
      contentEl.classList.add('italic', 'text-white/60'); // Add styling for thinking state

      let fullText = "";
      let sentenceBuffer = "";
      let audioQueue = [];
      let isPlayingAudio = false;

      const playNextInQueue = async () => {
        if (audioQueue.length === 0 || isPlayingAudio) return;
        isPlayingAudio = true;
        try {
          await avatarRenderer.speakFromUrl(`${API_BASE_URL}${url}`);
        } catch (e) {
          console.error("Audio playback error:", e);
        }
        isPlayingAudio = false;
        playNextInQueue();
      };

      const processSentence = async (sentence) => {
        if (!sentence.trim()) return;
        try {
          const ttsRes = await fetch(`${API_BASE_URL}/tts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: sentence })
          });
          const ttsData = await ttsRes.json();
          if (ttsData.audio_url) {
            audioQueue.push(ttsData.audio_url);
            // Wait until text is fully loaded to play
          }
        } catch (e) {
          console.error("TTS request error:", e);
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        fullText += chunk;
        sentenceBuffer += chunk;

        // Sentence detection for TTS (Only if input was voice)
        if (wasVoice && sentenceBuffer.match(/[.!?]\s/)) {
          const parts = sentenceBuffer.split(/([.!?]\s)/);
          const sentence = parts[0] + parts[1];
          processSentence(sentence);
          sentenceBuffer = sentenceBuffer.slice(sentence.length);
        }
      }

      // Final Render: Replace "Thinking..." with full response
      contentEl.classList.remove('italic', 'text-white/60');
      contentEl.innerText = fullText.trimStart();
      messagesContainer.scrollTop = messagesContainer.scrollHeight;

      // START AUDIO NOW (Text is visible)
      playNextInQueue();

      // 6. Handle Actions (Cart)
      const cartMatch = fullText.match(/<<CART:(.*?)>>/);
      if (cartMatch) {
        try {
          const cartData = JSON.parse(cartMatch[1]);
          console.log("Adding to cart:", cartData);
          addMessage(`🛒 [System]: Added ${cartData.item} to cart.`, false);

          // Sync order to SQLite backend
          const user = getStoredUser();
          fetch(`${API_BASE_URL}/order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              user_id: user.email || user.name,
              items: [cartData.item],
              total: cartData.price || 0
            })
          }).catch(e => console.error("Order sync failed:", e));

        } catch (e) {
          console.error("Cart parsing error:", e);
        }
      }

    }).catch(err => {
      console.error(err);
      if (loadingDiv) loadingDiv.remove();
      addMessage("⚠️ Error: Sales Brain Unreachable.", false);
    });

    return; // Stop the outer function execution since we handled it in the promise

    // Legacy Code below is skipped
    /* 
    const res = await fetch('http://localhost:8000/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    */
  };

  sendBtn.addEventListener('click', handleSend);
  input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleSend();
  });

  // --- Voice-to-Text Implementation ---
  const micBtn = document.getElementById('mic-btn');
  let recognition = null;
  let isRecording = false;

  if (window.SpeechRecognition || window.webkitSpeechRecognition) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event) => {
      if (!isRecording) return; // Ignore if we stopped manually
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        transcript += event.results[i][0].transcript;
      }
      isVoiceInputSource = true; // Flag this as voice input
      input.value = transcript;
    };

    // Reset voice flag if user types manually
    input.addEventListener('input', () => {
      isVoiceInputSource = false;
    });

    recognition.onend = () => {
      isRecording = false;
      micBtn.classList.remove('bg-red-500/80', 'text-white');
      micBtn.classList.add('bg-brand-black/40', 'text-brand-gold');
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      stopRecording();
    };
  }

  const startRecording = () => {
    if (!recognition) return;
    try {
      recognition.start();
      isRecording = true;
      micBtn.classList.remove('bg-brand-black/40', 'text-brand-gold');
      micBtn.classList.add('bg-red-500/80', 'text-white', 'animate-pulse');
    } catch (e) {
      console.error(e);
    }
  };

  const stopRecording = () => {
    if (!recognition) return;
    recognition.stop();
    micBtn.classList.remove('animate-pulse');
    // Ensure mic stream is closed (SpeechRecognition handle this internally but user wants to be sure)
  };

  micBtn.addEventListener('click', () => {
    if (isRecording) {
      isRecording = false; // Immediately disable updates in onresult
      stopRecording();
      // Auto-send when recording stops
      setTimeout(handleSend, 100);
    } else {
      startRecording();
    }
  });

  // --- Onboarding Logic ---
  const modal = document.getElementById('onboarding-modal');
  const obNameRaw = document.getElementById('ob-name');
  const obEmailRaw = document.getElementById('ob-email');
  const obSubmit = document.getElementById('ob-submit');

  const checkOnboarding = () => {
    const user = getStoredUser();
    if (!user.email || !user.name || user.name === 'Guest') {
      modal.classList.remove('hidden');
      input.disabled = true;
      sendBtn.disabled = true;
      micBtn.disabled = true;
      input.placeholder = "Please complete onboarding first...";
      return false;
    } else {
      modal.classList.add('hidden');
      input.disabled = false;
      sendBtn.disabled = false;
      micBtn.disabled = false;
      input.placeholder = "Write message here...";
      return true;
    }
  };

  obSubmit.addEventListener('click', async () => {
    const name = obNameRaw.value.trim();
    const email = obEmailRaw.value.trim();

    if (!name || !email) {
      alert("Please provide both name and email to proceed.");
      return;
    }

    if (!email.includes('@')) {
      alert("Please provide a valid email address.");
      return;
    }

    localStorage.setItem('aureeq_user_name', name);
    localStorage.setItem('aureeq_user_email', email);

    if (checkOnboarding()) {
      // Trigger welcome now that we have identity
      initWelcome(name);
    }
  });

  // Initial Check
  const isOnboarded = checkOnboarding();

  // Request Microphone Permission on start
  const requestMicPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      // Permission granted, show mic button
      micBtn.classList.remove('hidden');
      micBtn.classList.add('flex');
      // Stop the stream immediately after permission check to not hold the mic
      stream.getTracks().forEach(track => track.stop());
    } catch (err) {
      console.warn("Microphone access denied or not available:", err);
    }
  };

  requestMicPermission();

  // Fetch and play Welcome message
  const initWelcome = async (forceName = null) => {
    const user = getStoredUser();
    // Don't welcome if not onboarded yet
    if (!user.email || !user.name || user.name === 'Guest') return;

    try {
      let welcomeUrl = `${API_BASE_URL}/welcome?user_id=${encodeURIComponent(user.email)}`;
      if (forceName) {
        welcomeUrl += `&name=${encodeURIComponent(forceName)}`;
      }

      console.log("Fetching personalized welcome message...");
      const res = await fetch(welcomeUrl);
      const data = await res.json();
      if (data.audio_url && avatarRenderer) {
        const audioUrl = `${API_BASE_URL}${data.audio_url}`;

        // Browsers block autoplay. We'll try to play, 
        // but also setup a one-time listener to play on first click if it fails.
        const playWelcome = () => {
          avatarRenderer.speakFromUrl(audioUrl).catch(e => console.warn("Autoplay blocked:", e));
        };

        playWelcome();

        // One-time listener for the whole document to resume audio if blocked
        const resumeAudio = () => {
          if (avatarRenderer.audioCtx.state === 'suspended') {
            avatarRenderer.audioCtx.resume().then(() => {
              playWelcome();
            });
          }
          document.removeEventListener('click', resumeAudio);
        };
        document.addEventListener('click', resumeAudio);
      }
    } catch (err) {
      console.warn("Could not fetch welcome audio:", err);
    }
  };

  // Small delay to ensure everything is ready
  setTimeout(() => {
    if (isOnboarded) initWelcome();
  }, 1000);
}
