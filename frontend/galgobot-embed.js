/**
 * GalgoBot Embed Script
 * ======================
 * Drop this single <script> tag into ANY website to embed the Galgotias chatbot.
 *
 * USAGE:
 *   <script
 *     src="https://your-cdn.com/galgobot-embed.js"
 *     data-api="https://your-backend.com/api/chat"
 *     data-primary="#4f46e5"
 *     data-position="right"
 *   ></script>
 */
(function () {
  "use strict";

  // Read configuration from script tag attributes
  const script = document.currentScript || (function () {
    const scripts = document.getElementsByTagName("script");
    return scripts[scripts.length - 1];
  })();

  const config = {
    apiUrl:    script.getAttribute("data-api") || "http://localhost:8000/api/chat",
    primary:   script.getAttribute("data-primary") || "#4f46e5",
    secondary: script.getAttribute("data-secondary") || "#06b6d4",
    position:  script.getAttribute("data-position") || "right",
    botName:   script.getAttribute("data-bot-name") || "GalgoBot",
  };

  // Inject CSS link
  const cssLink = document.createElement("link");
  cssLink.rel  = "stylesheet";
  cssLink.href = script.src.replace("galgobot-embed.js", "style.css");
  document.head.appendChild(cssLink);

  // Inject Inter font
  if (!document.querySelector('link[href*="fonts.googleapis.com/css2?family=Inter"]')) {
    const fontLink = document.createElement("link");
    fontLink.rel = "stylesheet";
    fontLink.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap";
    document.head.appendChild(fontLink);
  }

  // Inject widget HTML
  const widgetHtml = `
  <div id="galgo-chat-widget">
    <button class="galgo-trigger" id="galgoTrigger" aria-label="Open GalgoBot">
      <div class="trigger-icon open-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      </div>
      <div class="trigger-icon close-icon hidden">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </div>
      <span class="trigger-pulse"></span>
    </button>

    <div class="galgo-window" id="galgoWindow" aria-hidden="true">
      <div class="galgo-header">
        <div class="galgo-header-left">
          <div class="bot-avatar"><span>GU</span><span class="avatar-status"></span></div>
          <div class="header-info">
            <h4>${config.botName}</h4>
            <span class="header-status"><span class="status-dot"></span> Online • Galgotias University</span>
          </div>
        </div>
        <div class="galgo-header-right">
          <button class="icon-btn" id="langToggle"><span id="langLabel">हि</span></button>
          <button class="icon-btn" id="clearChat" title="Clear">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
            </svg>
          </button>
          <button class="icon-btn close-btn" id="galgoClose">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
      </div>

      <div class="galgo-messages" id="galgoMessages"></div>

      <div class="galgo-suggestions" id="galgoSuggestions">
        <button class="suggestion-chip" data-msg="How do I apply for admission?">📝 Admissions</button>
        <button class="suggestion-chip" data-msg="What is the fee for B.Tech?">💰 Fees</button>
        <button class="suggestion-chip" data-msg="Tell me about scholarships">🏆 Scholarships</button>
        <button class="suggestion-chip" data-msg="What are the placement stats?">💼 Placements</button>
        <button class="suggestion-chip" data-msg="Tell me about hostel facilities">🏠 Hostel</button>
      </div>

      <div class="galgo-input-area">
        <div class="galgo-input-wrap">
          <textarea id="galgoInput" class="galgo-input" placeholder="Ask about Galgotias University..." rows="1"></textarea>
          <button class="galgo-send" id="galgoSend">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
        <div class="galgo-footer-bar">Powered by <strong>GalgoBot AI</strong></div>
      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML("beforeend", widgetHtml);

  // Load chatbot.js
  const chatScript = document.createElement("script");
  chatScript.src = script.src.replace("galgobot-embed.js", "chatbot.js");
  chatScript.onload = () => {
    // Override API URL if provided
    if (window._galgoConfig) {
      window._galgoConfig.API_URL = config.apiUrl;
    }
  };
  document.body.appendChild(chatScript);
})();
