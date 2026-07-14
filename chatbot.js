/* ============================================================
   SoftEdge Interiors — AI Chatbot Assistant
   ============================================================ */

(function () {
    /* ── Knowledge Base ──────────────────────────────────────── */
    const KB = [
        {
            keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening', 'good afternoon', 'namaste'],
            answer: "Hello! 👋 Welcome to **SoftEdge Interiors**. I'm your design assistant. How can I help you today? You can ask me about our services, pricing, design styles, consultation process, or anything interior-related!"
        },
        {
            keywords: ['service', 'offer', 'what do you do', 'what you do', 'expertise'],
            answer: "We offer a comprehensive range of interior design services:\n\n🏠 **Residential Design** — Complete home interiors from concept to installation\n🏢 **Commercial Spaces** — Offices, retail stores & hospitality environments\n🔨 **Renovation Planning** — Strategic renovations for maximum impact\n📐 **Space Planning** — Optimising layouts for flow & functionality\n🪑 **Furniture Curation** — Hand-selected pieces from finest artisans\n💡 **Lighting Design** — Ambient, accent & task lighting solutions\n\nWould you like to know more about any specific service?"
        },
        {
            keywords: ['price', 'cost', 'pricing', 'charge', 'fee', 'rate', 'budget', 'how much', 'expensive'],
            answer: "Our pricing varies depending on the scope and scale of your project:\n\n💰 **Studio / Small Apartment** — Starting from ₹1.5 Lakhs\n💰 **2–3 BHK Residential** — ₹3–8 Lakhs\n💰 **Villa / Bungalow** — ₹8–25 Lakhs\n💰 **Commercial Spaces** — Custom quote\n\nPricing factors include area size, materials chosen, and complexity of design. We recommend booking a **free consultation** for an accurate estimate tailored to your needs."
        },
        {
            keywords: ['consult', 'consultation', 'appointment', 'book', 'schedule', 'meeting', 'visit'],
            answer: "We offer a **free initial consultation**! 🎉\n\nHere's how to get started:\n1. Go to our **Contact** page and fill out the enquiry form\n2. Or call us directly at **+91 82961 94772**\n3. Or email us at **vamshitharp@gmail.com**\n\nWe'll get back to you within 24 hours to schedule your consultation at a convenient time."
        },
        {
            keywords: ['contact', 'reach', 'phone', 'email', 'address', 'location', 'office', 'where are you'],
            answer: "You can reach us through any of these channels:\n\n📍 **Address:** BTM Layout 14th Main Road, Bangalore – 560076\n📞 **Phone:** +91 82961 94772\n✉️ **Email:** vamshitharp@gmail.com\n🕐 **Working Hours:** Monday – Saturday, 10 AM – 7 PM\n\nOr simply visit our [Contact Page](contact.html) and we'll respond within 24 hours!"
        },
        {
            keywords: ['project', 'portfolio', 'work', 'example', 'gallery', 'showcase', 'past'],
            answer: "We have completed **350+ projects** over 12 years! 🏆\n\nOur portfolio spans:\n🛋️ Modern living rooms & master bedrooms\n🍳 Designer kitchens & dining spaces\n🛁 Luxury bathrooms\n🏨 Boutique hotel lobbies\n🏢 Corporate offices\n\nVisit our [Projects Page](projects.html) to explore our full gallery filterable by category (Residential, Commercial, Renovation)."
        },
        {
            keywords: ['style', 'modern', 'contemporary', 'traditional', 'minimalist', 'luxury', 'theme', 'aesthetic'],
            answer: "We design across all popular interior styles:\n\n✨ **Modern & Contemporary** — Clean lines, neutral palettes, functional elegance\n🏛️ **Classic & Traditional** — Rich textures, ornate details, timeless elegance\n🤍 **Minimalist** — 'Less is more', uncluttered, serene spaces\n🌿 **Biophilic** — Nature-inspired, sustainable materials, greenery\n🥂 **Luxury** — Premium materials, bespoke furniture, opulent finishes\n🏖️ **Coastal** — Light colours, natural textures, relaxed vibes\n\nWe tailor every design to **your unique personality and lifestyle**!"
        },
        {
            keywords: ['how long', 'timeline', 'duration', 'time', 'how many days', 'weeks', 'months'],
            answer: "Project timelines depend on the scope of work:\n\n⏱️ **Colour Consultation / E-Design** — 1–2 weeks\n⏱️ **Single Room Makeover** — 3–6 weeks\n⏱️ **Full Apartment (2–3 BHK)** — 2–4 months\n⏱️ **Villa / Large Home** — 4–8 months\n⏱️ **Commercial Project** — 2–6 months\n\nWe provide a detailed project schedule at the start so you always know what to expect!"
        },
        {
            keywords: ['colour', 'color', 'palette', 'paint', 'shade', 'hue', 'combination'],
            answer: "Colour selection is one of our favourite parts of the design process! 🎨\n\nWe consider:\n• **Natural light** in your space throughout the day\n• **Room function** (energising for offices, calming for bedrooms)\n• **Your personal colour preferences**\n• **Adjacent spaces** for a cohesive flow\n\nCurrent trending palettes we're loving: warm terracottas, sage greens, rich navy blues, and warm off-whites. Would you like a colour consultation?"
        },
        {
            keywords: ['furniture', 'sofa', 'bed', 'table', 'chair', 'wardrobe', 'storage', 'piece'],
            answer: "We provide a **complete furniture curation service** — from concept to procurement:\n\n🛋️ Custom-designed pieces built to your specifications\n🌍 Sourcing from top artisans across India and globally\n📦 End-to-end coordination including delivery and installation\n\nWe partner with premium brands as well as skilled local craftsmen to give you the best of both worlds at competitive pricing."
        },
        {
            keywords: ['vastu', 'feng shui', 'energy', 'direction', 'positive'],
            answer: "Yes, we incorporate **Vastu Shastra** principles in our designs upon request! 🧭\n\nThis includes:\n• Directional placement of rooms and furniture\n• Selection of auspicious colours for each direction\n• Balancing the five elements in your space\n• Ensuring positive energy flow throughout the home\n\nWe believe good design should be both beautiful AND harmonious with your beliefs."
        },
        {
            keywords: ['3d', 'render', 'visualize', 'visualization', 'preview', 'design plan', 'floor plan'],
            answer: "Absolutely! We provide **photorealistic 3D visualisations** before any work begins! 🖥️\n\nOur design process includes:\n1. **Initial brief & site measurement**\n2. **Concept mood boards**\n3. **2D floor plans & layouts**\n4. **Detailed 3D renders** (you'll see exactly how your space will look)\n5. **Material & finish selection**\n6. **Execution & installation**\n\nNo surprises — you approve everything before we start!"
        },
        {
            keywords: ['experience', 'year', 'old', 'how long have', 'established', 'founded'],
            answer: "SoftEdge Interiors has been crafting beautiful spaces for **12+ years** since 2013! 🏆\n\nOur track record:\n✅ **350+** projects completed\n✅ **280+** happy clients\n✅ **15** design awards won\n✅ Operating across Bangalore, Hyderabad, and major South Indian cities\n\nOur experience spans residential homes, corporate offices, retail stores, and hospitality spaces."
        },
        {
            keywords: ['team', 'designer', 'architect', 'staff', 'who', 'people'],
            answer: "Our team is a passionate group of creative professionals:\n\n🎨 **Lead Interior Designers** — Award-winning design visionaries\n📐 **Space Planners & Architects** — Masters of layout optimisation\n💡 **Lighting Specialists** — Experts in mood-setting illumination\n🪑 **Procurement Executives** — Sourcing the finest materials & furniture\n🔨 **Project Managers** — Ensuring flawless on-time delivery\n\nEvery project is led by a dedicated designer who becomes your single point of contact throughout."
        },
        {
            keywords: ['thank', 'thanks', 'great', 'awesome', 'amazing', 'perfect', 'wonderful', 'helpful'],
            answer: "You're very welcome! 😊 It's our pleasure to help.\n\nIf you're ready to take the next step, do visit our **[Contact Page](contact.html)** to book a **free consultation**. We'd love to transform your space into something extraordinary! ✨"
        },
        {
            keywords: ['bye', 'goodbye', 'see you', 'take care', 'later'],
            answer: "Thank you for visiting SoftEdge Interiors! 🙏\n\nFeel free to come back anytime with more questions. We hope to work with you soon to create your dream space. Have a wonderful day! ✨"
        }
    ];

    const DEFAULT_RESPONSE = "That's a great question! I don't have a specific answer for that right now, but our design experts would love to help. 😊\n\nYou can:\n📞 **Call us:** +91 82961 94772\n✉️ **Email:** vamshitharp@gmail.com\n📋 **Fill our form:** [Contact Page](contact.html)\n\nWe respond within 24 hours!";

    const QUICK_REPLIES = [
        { label: '💰 Pricing', msg: 'What is your pricing?' },
        { label: '🏠 Services', msg: 'What services do you offer?' },
        { label: '📅 Consultation', msg: 'How do I book a consultation?' },
        { label: '🎨 Design Styles', msg: 'What design styles do you work with?' },
        { label: '⏱️ Timeline', msg: 'How long does a project take?' },
        { label: '📞 Contact', msg: 'How can I contact you?' }
    ];

    /* ── Build UI ─────────────────────────────────────────────── */
    const chatHTML = `
    <div id="softedge-chatbot" aria-label="SoftEdge Chat Assistant">
      <!-- Toggle Button -->
      <button id="chatbot-toggle" aria-label="Open chat assistant">
        <span class="chat-icon">💬</span>
        <span class="close-icon">✕</span>
        <span class="chat-badge" id="chatBadge">1</span>
      </button>

      <!-- Chat Window -->
      <div id="chatbot-window" role="dialog" aria-label="SoftEdge Interior Design Assistant">
        <div class="chatbot-header">
          <div class="chatbot-avatar">SE</div>
          <div class="chatbot-header-info">
            <span class="chatbot-name">SoftEdge Assistant</span>
            <span class="chatbot-status"><span class="status-dot"></span>Online</span>
          </div>
          <button class="chatbot-close-btn" id="chatbotClose" aria-label="Close chat">✕</button>
        </div>

        <div class="chatbot-messages" id="chatbotMessages">
          <!-- Messages injected by JS -->
        </div>

        <div class="chatbot-quick-replies" id="chatbotQuickReplies"></div>

        <div class="chatbot-input-area">
          <input type="text" id="chatbotInput" placeholder="Ask me anything about interiors…" autocomplete="off" maxlength="300" />
          <button id="chatbotSend" aria-label="Send message">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </div>
  `;

    /* Inject into body */
    const wrapper = document.createElement('div');
    wrapper.innerHTML = chatHTML.trim();
    document.body.appendChild(wrapper.firstChild);

    /* ── References ─────────────────────────────────────────── */
    const toggle = document.getElementById('chatbot-toggle');
    const win = document.getElementById('chatbot-window');
    const messagesEl = document.getElementById('chatbotMessages');
    const inputEl = document.getElementById('chatbotInput');
    const sendBtn = document.getElementById('chatbotSend');
    const closeBtn = document.getElementById('chatbotClose');
    const quickRepliesEl = document.getElementById('chatbotQuickReplies');
    const badge = document.getElementById('chatBadge');

    let isOpen = false;

    /* ── Toggle & Open/Close ─────────────────────────────────── */
    function openChat() {
        isOpen = true;
        win.classList.add('open');
        toggle.classList.add('active');
        badge.style.display = 'none';
        setTimeout(() => inputEl.focus(), 300);
    }

    function closeChat() {
        isOpen = false;
        win.classList.remove('open');
        toggle.classList.remove('active');
    }

    toggle.addEventListener('click', () => isOpen ? closeChat() : openChat());
    closeBtn.addEventListener('click', closeChat);

    /* ── Message Rendering ───────────────────────────────────── */
    function parseMarkdown(text) {
        return text
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_self">$1</a>')
            .replace(/\n/g, '<br>');
    }

    function addMessage(text, sender = 'bot', delay = 0) {
        return new Promise(resolve => {
            setTimeout(() => {
                const msgDiv = document.createElement('div');
                msgDiv.className = `chatbot-msg chatbot-msg--${sender}`;

                if (sender === 'bot') {
                    const avatar = document.createElement('div');
                    avatar.className = 'msg-avatar';
                    avatar.textContent = 'SE';
                    msgDiv.appendChild(avatar);
                }

                const bubble = document.createElement('div');
                bubble.className = 'msg-bubble';
                bubble.innerHTML = parseMarkdown(text);
                msgDiv.appendChild(bubble);

                messagesEl.appendChild(msgDiv);
                setTimeout(() => msgDiv.classList.add('visible'), 20);
                scrollToBottom();
                resolve();
            }, delay);
        });
    }

    function showTyping() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'chatbot-msg chatbot-msg--bot chatbot-typing';
        typingDiv.id = 'typingIndicator';
        const avatar = document.createElement('div');
        avatar.className = 'msg-avatar';
        avatar.textContent = 'SE';
        typingDiv.appendChild(avatar);
        const bubble = document.createElement('div');
        bubble.className = 'msg-bubble typing-bubble';
        bubble.innerHTML = '<span></span><span></span><span></span>';
        typingDiv.appendChild(bubble);
        messagesEl.appendChild(typingDiv);
        setTimeout(() => typingDiv.classList.add('visible'), 20);
        scrollToBottom();
    }

    function hideTyping() {
        const t = document.getElementById('typingIndicator');
        if (t) t.remove();
    }

    function scrollToBottom() {
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    /* ── Quick Replies ───────────────────────────────────────── */
    function renderQuickReplies() {
        quickRepliesEl.innerHTML = '';
        QUICK_REPLIES.forEach(qr => {
            const btn = document.createElement('button');
            btn.className = 'quick-reply-btn';
            btn.textContent = qr.label;
            btn.addEventListener('click', () => {
                handleUserMessage(qr.msg);
            });
            quickRepliesEl.appendChild(btn);
        });
    }

    /* ── NLP Matching ────────────────────────────────────────── */
    function getResponse(userText) {
        const lower = userText.toLowerCase().trim();
        let bestMatch = null;
        let bestScore = 0;

        for (const entry of KB) {
            let score = 0;
            for (const kw of entry.keywords) {
                if (lower.includes(kw)) score += kw.split(' ').length;
            }
            if (score > bestScore) {
                bestScore = score;
                bestMatch = entry;
            }
        }

        return bestScore > 0 ? bestMatch.answer : DEFAULT_RESPONSE;
    }

    /* ── Handle Message ──────────────────────────────────────── */
    async function handleUserMessage(text) {
        const trimmed = text.trim();
        if (!trimmed) return;

        inputEl.value = '';
        sendBtn.disabled = true;
        inputEl.disabled = true;
        quickRepliesEl.style.display = 'none';

        await addMessage(trimmed, 'user');
        showTyping();

        const thinkTime = 600 + Math.random() * 700;
        setTimeout(async () => {
            hideTyping();
            const response = getResponse(trimmed);
            await addMessage(response, 'bot');
            sendBtn.disabled = false;
            inputEl.disabled = false;
            inputEl.focus();
            // Show quick replies again after response
            quickRepliesEl.style.display = 'flex';
        }, thinkTime);
    }

    /* ── Event Listeners ─────────────────────────────────────── */
    sendBtn.addEventListener('click', () => handleUserMessage(inputEl.value));

    inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleUserMessage(inputEl.value);
        }
    });

    /* ── Init ─────────────────────────────────────────────────── */
    async function init() {
        renderQuickReplies();
        await addMessage("👋 Hi there! I'm the **SoftEdge Interior Design Assistant**.\n\nI can help you with information about our services, pricing, design styles, timelines, and more. What would you like to know?", 'bot', 100);
        // Show badge on page load to attract attention
        setTimeout(() => {
            if (!isOpen) badge.style.display = 'flex';
        }, 3000);
    }

    init();
})();
