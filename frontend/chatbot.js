/**
 * GalgoBot — Chatbot Widget JavaScript
 * ======================================
 * Self-contained, embeddable chatbot widget for Galgotias University.
 * Works standalone (built-in knowledge base) or connected to the backend API.
 *
 * EMBED ON ANY WEBSITE:
 *   <link rel="stylesheet" href="https://your-cdn/chatbot.css">
 *   <script src="https://your-cdn/chatbot.js"></script>
 */

(function () {
  "use strict";

  /* ─── Configuration ──────────────────────────────────────────────────── */
  const CONFIG = {
    // Auto-detects environment: uses Render backend in production, localhost in dev
    API_URL: (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")
      ? "http://localhost:8000/api/chat"
      : "https://galgotias-chatbot-api.onrender.com/api/chat",
    // Set to false to always use built-in responses (no backend needed)
    USE_BACKEND: true,
    BOT_NAME: "GalgoBot",
    UNIVERSITY: "Galgotias University",
    TYPING_DELAY_MIN: 800,
    TYPING_DELAY_MAX: 2000,
    MAX_HISTORY: 50,
  };

  /* ─── Built-in Knowledge Base (Fallback – no backend needed) ─────────── */
  const KB = {
    greetings: {
      patterns: ["hi", "hello", "hey", "namaste", "good morning", "good evening", "good afternoon", "नमस्ते", "हैलो"],
      response: () => `👋 Hello! Welcome to **Galgotias University**! I'm **GalgoBot**, your AI assistant.

I can help you with:
• 🎓 **Admissions** – Process, eligibility, entrance exams
• 💰 **Fees & Scholarships** – Structure & merit waivers
• 📚 **Courses & Programs** – UG, PG, Ph.D options
• 🏠 **Campus Life** – Hostel, clubs, sports, facilities
• 💼 **Placements** – Stats, top recruiters, internships
• 📍 **Location & Contact** – How to reach us

What would you like to know? 😊`
    },

    admissions: {
      patterns: ["admission", "apply", "application", "how to join", "enroll", "enrollment", "join gu", "join galgotias", "प्रवेश", "दाखिला"],
      response: () => `🎓 **Admission Process at Galgotias University**

**Step-by-Step Guide:**
1️⃣ Register at **admissions.galgotiasuniversity.edu.in**
2️⃣ Fill the online application form
3️⃣ Upload documents (marksheets, ID proof, photos)
4️⃣ Pay the application fee online
5️⃣ Submit JEE Main / CUET / GU-SAT score OR appear for merit-based counselling
6️⃣ Receive offer letter
7️⃣ Pay tuition fees to confirm admission
8️⃣ Document verification at campus

**Accepted Entrance Exams:**
🔹 Engineering: JEE Main, CUET, GU-SAT
🔹 Management: CAT, MAT, XAT, CMAT, CUET-PG
🔹 Law: CLAT, CUET
🔹 Other programs: CUET / Merit-based

📧 **Email:** registrar@galgotiasuniversity.edu.in
🌐 **Website:** www.galgotiasuniversity.edu.in

Would you like eligibility details for a specific program?`
    },

    fees: {
      patterns: ["fee", "fees", "cost", "tuition", "फीस", "charge", "how much", "price", "payment"],
      response: () => `💰 **Fee Structure at Galgotias University** *(Approx.)*

**Undergraduate Programs:**
| Program | Annual Fee |
|---------|-----------|
| B.Tech (CSE/AI/ECE/ME) | ₹1.50L – ₹2.25L |
| BBA | ₹1.00L – ₹1.50L |
| BCA | ₹80K – ₹1.20L |
| B.Sc / B.Com | ₹60K – ₹1.00L |
| BA LLB / BBA LLB | ₹1.20L – ₹1.80L |
| B.Pharm | ₹1.00L – ₹1.50L |

**Postgraduate Programs:**
| Program | Annual Fee |
|---------|-----------|
| MBA | ₹1.50L – ₹2.00L |
| M.Tech | ₹1.00L – ₹1.50L |
| MCA | ₹80K – ₹1.20L |
| Ph.D | ₹50K – ₹80K |

**Hostel (incl. meals):**
🏠 Boys: ₹70K – ₹90K/year
🏠 Girls: ₹80K – ₹1.00L/year

⚠️ *Fees are approximate. Contact admissions for exact figures.*
💡 *Scholarships available – up to 100% fee waiver!*

Want to know about scholarship opportunities?`
    },

    scholarships: {
      patterns: ["scholarship", "waiver", "financial aid", "discount", "free", "छात्रवृत्ति", "scholarship"],
      response: () => `🏆 **Scholarships at Galgotias University**

**Merit-Based Scholarships:**
🥇 **90%+ in Class 12** → Up to 50-100% tuition fee waiver
🎯 **GU-SAT Toppers** → Up to 100% tuition fee waiver
📊 **Academic Excellence** → 10-25% reduction for top university performers

**Category Scholarships:**
⚽ **Sports Scholarship** – National/State level athletes
👨‍👩‍👧 **Sibling Scholarship** – Special concession for siblings of GU students
🌍 **International Student Scholarship** – Up to 30% reduction

**Government Schemes:**
✅ UP State Scholarship (Pre & Post Matric)
✅ Bihar Student Credit Card Scheme
✅ SC/ST/OBC government grants
✅ National Scholarship Portal (NSP)
✅ Education Loans: SBI, PNB, Bank of Baroda

**EMI / Installment Options:**
💳 Semester-wise fee payment available

🔗 Apply at: **admissions.galgotiasuniversity.edu.in**
📧 Enquire: registrar@galgotiasuniversity.edu.in`
    },

    placements: {
      patterns: ["placement", "job", "package", "salary", "lpa", "recruit", "campus placement", "career", "प्लेसमेंट", "नौकरी"],
      response: () => `💼 **Placement Highlights 2026 – Galgotias University**

**Key Statistics:**
🏢 **1200+** Companies Recruited
💰 **₹60 LPA** Highest Package (2026)
📊 **₹5.4 LPA** Average Package
⭐ **300+** Niche & Premium Offers
🚀 **100+** Startups Recruited

**Top Recruiters Include:**
TCS • Infosys • Wipro • HCL • Amazon • Microsoft
Google • Deloitte • JP Morgan • Goldman Sachs • IBM
Oracle • SAP • Accenture • Cognizant • Samsung • Bosch

**Placement Support:**
🎯 Career Planning & Development Division (CPDD)
📝 Mock interviews, GD sessions, resume building
🎓 Aptitude & soft skills training (EEP program)
🤝 200+ corporate tie-ups for live projects & internships

**Internships:** 600+ companies offer internships; many B.Tech programs have mandatory 3rd year internship.

Want to know about specific company placements or internship opportunities?`
    },

    hostel: {
      patterns: ["hostel", "accommodation", "stay", "room", "mess", "dormitory", "हॉस्टल", "रहना"],
      response: () => `🏠 **Hostel Facilities at Galgotias University**

Separate hostels for **Boys** and **Girls** with modern amenities:

**Facilities:**
✅ 24/7 high-speed Wi-Fi
✅ AC and Non-AC room options
✅ Hygienic mess (Veg + Non-Veg meals)
✅ 24/7 CCTV surveillance & security
✅ Laundry facility
✅ Indoor games room & TV room
✅ Hot water geysers
✅ Medical assistance

**Annual Fee (approx. incl. meals):**
🧑 Boys Hostel: **₹70,000 – ₹90,000/year**
👩 Girls Hostel: **₹80,000 – ₹1,00,000/year**

*(Fee varies by room type: single/double/triple sharing)*

📍 Located within the 52-acre secure campus on Yamuna Expressway, Greater Noida.

For hostel availability & room booking, contact the admissions office.`
    },

    courses: {
      patterns: ["course", "program", "degree", "btech", "b.tech", "mba", "mca", "bca", "bba", "bsc", "llb", "phd", "courses offered", "कोर्स", "programs"],
      response: () => `📚 **Programs at Galgotias University**

**Engineering & Technology:**
• B.Tech: CSE, AI&ML, Data Science, Cloud, Cyber Security, ECE, ME, Civil, EE, IT
• M.Tech | Ph.D (All branches)

**Artificial Intelligence (Dedicated School):**
• B.Tech AI | M.Tech AI | Ph.D AI

**Management:**
• BBA | MBA | EMBA | Ph.D

**Computer Applications:**
• BCA | MCA | B.Sc (IT)

**Law:**
• BA LLB (5-year) | BBA LLB (5-year) | LLM | Ph.D

**Sciences & Healthcare:**
• Pharmacy: B.Pharm | M.Pharm
• Nursing: B.Sc Nursing | M.Sc Nursing | GNM
• Forensic Sciences: B.Sc | M.Sc
• B.Sc | M.Sc (various specializations)

**Other Programs:**
• Liberal Arts (BA, MA, B.Des)
• Aviation, Logistics & Tourism Management
• Skill Sciences & Entrepreneurship
• Certificate & Diploma Programs
• Online Courses: galgotiasonline.edu.in

Which program are you interested in? I can give you more details! 🎓`
    },

    campus: {
      patterns: ["campus", "facility", "facilities", "lab", "library", "sports", "club", "fest", "unifest", "infrastructure", "कैम्पस"],
      response: () => `🏛️ **Life at Galgotias University Campus**

**52-Acre Green Campus on Yamuna Expressway**

**Academic Facilities:**
📚 Library: 1 Lakh+ books, e-journals, digital resources
🔬 50+ Advanced Labs (AI, Robotics, Cisco, HP-Intel, Tata Tech)
💻 iOS Development Centre (ISDP)
🤖 Galgotias Centre for Supercomputing & AI Research

**Student Life:**
🎭 **50+ Clubs:** Music, Dance, Drama, Robotics, Coding, Photography
🏃 **Sports:** Cricket, Football, Swimming, Basketball, Tennis, Gym
🎪 **Unifest** – Annual cultural & technical extravaganza
🚀 **Incubation Centre:** 100+ startups (India's largest!)

**Daily Amenities:**
🍽️ Multi-cuisine cafeterias & food courts
🏥 Medical centre with qualified doctors
🚌 Transport buses: Delhi, Noida, Greater Noida routes
📶 Campus-wide Wi-Fi
🏧 ATM on campus

**Special Achievements:**
👥 NSS & NCC units
🏆 Smart India Hackathon winners
🍎 VedIQ, Sakhi, Artistica, Kipp – student-built iOS apps on App Store

What aspect of campus life interests you most?`
    },

    location: {
      patterns: ["location", "address", "where", "contact", "reach", "map", "how far", "पता", "कहाँ", "contact details"],
      response: () => `📍 **Galgotias University – Location & Contact**

**Address:**
Plot No.2, Sector 17-A
Yamuna Expressway, Opposite Buddha International Circuit
Greater Noida, Gautam Buddh Nagar
Uttar Pradesh – **203201**

**How to Reach:**
✈️ **Airport:** Indira Gandhi International (~40 km)
🚂 **Railway:** New Delhi / Hazrat Nizamuddin (~35 km)
🚌 **Bus:** Direct buses from Delhi, Noida & Greater Noida
🚗 **Road:** Via Yamuna Expressway (well-connected highway)

**Contact:**
📧 Registrar: registrar@galgotiasuniversity.edu.in
📧 VC Office: vcoffice@galgotiasuniversity.edu.in
🌐 Website: www.galgotiasuniversity.edu.in
🎓 Admissions: admissions.galgotiasuniversity.edu.in
👩‍💻 Student Portal: gustudent.icloudems.com`
    },

    research: {
      patterns: ["research", "phd", "ph.d", "doctorate", "publication", "patent", "research centre", "शोध"],
      response: () => `🔬 **Research at Galgotias University**

**Key Highlights:**
• Thousands of publications in **Scopus & Web of Science indexed journals**
• **100+ Patents** filed and granted
• **DSIR-SIRO** (Scientific & Industrial Research Organisation) recognition

**Research Centres:**
🤖 Galgotias Centre for Supercomputing & Advanced AI Research
🔩 Galgotias Semiconductor Research Lab (G-SRL)
🌍 Advanced Geotechnical and Earth Science Center
🚁 Centre for Drone Intelligence & Simulation
💡 Cisco Centre of Excellence
🏭 Tata Technologies Learning Centre
🖥️ HP-Intel AI for Future Workforce Lab

**Ph.D Programs:**
• Available in all major disciplines
• Admissions: **Twice a year** (Summer & Winter)
• Eligibility: Master's degree with **min. 55% marks**
• Duration: 3–5 years

**Apply for Ph.D:**
Visit: www.galgotiasuniversity.edu.in/p/phd-admission
📧 Email: registrar@galgotiasuniversity.edu.in`
    },

    about: {
      patterns: ["about", "galgotias", "university", "history", "ranking", "naac", "nirf", "accreditation", "established"],
      response: () => `🏛️ **About Galgotias University**

**Overview:**
📅 Established: **2011**
📍 Location: Greater Noida, Uttar Pradesh
🏆 Ranked: Top Private University in NCR / India

**Accreditations & Rankings:**
✅ **NAAC Accredited**
✅ **UGC Approved**
✅ **AICTE Approved**
✅ **NIRF Ranked**
✅ **AACSB** (Business School)
✅ B.Pharm: Pharmacy Council of India approved

**By the Numbers:**
🎓 100+ Programs across 20+ schools
👥 25,000+ students
👨‍🏫 1,000+ faculty members
🏢 1,200+ recruiting companies
💰 ₹60 LPA highest placement (2026)

**Vision:**
To be a globally recognized university fostering innovation, research, and holistic development.

**Channels:**
📺 GNN – Galgotias News Network (YouTube)
📱 iOS Dev Centre – Student-built apps on App Store`
    },

    gusат: {
      patterns: ["gusat", "gu-sat", "entrance test", "entrance exam", "galgotias aptitude", "aptitude test"],
      response: () => `📝 **GU-SAT – Galgotias Scholastic Aptitude Test**

GU-SAT is Galgotias University's own entrance examination for admissions to UG programs.

**Benefits of Appearing in GU-SAT:**
🥇 **Rank 1** → Up to 100% tuition fee waiver
🥈 **Top ranks** → Significant scholarship on tuition fee
📉 **All ranks** → Merit-based fee concessions

**GU-SAT Covers:**
• Mathematics / Quantitative Aptitude
• Logical Reasoning
• English Language & Comprehension
• General Awareness

**How to Appear:**
1. Register at admissions.galgotiasuniversity.edu.in
2. Select GU-SAT as entrance modality
3. Take the online test
4. Get your rank and corresponding scholarship

*GU-SAT is separate from JEE / CUET – you can use either!*

Contact admissions for GU-SAT schedule and dates.`
    },

    dates: {
      patterns: ["last date", "deadline", "date", "schedule", "when", "important dates", "academic calendar"],
      response: () => `📅 **Important Academic Dates 2025-26**

**Admissions Timeline:**
• Applications Open: November 2024
• Application Deadline: June 2025
• Counselling: June – July 2025
• Classes Begin: August 2025

**Current Semester (Even Sem 2025-26):**
• Mid-Term Exams: April 2026
• Semester End Exam (SEE): May–June 2026

**Ph.D Admissions:**
• Summer session: April–May
• Winter session: November–December

*(Dates are indicative and subject to change)*

📌 For the official academic calendar:
🔗 galgotiasuniversity.edu.in/p/academic-calendar

For exam datesheets and notifications:
🔗 galgotiasuniversity.edu.in/p/announcements/examination-announcement`
    },

    lateralEntry: {
      patterns: ["lateral entry", "direct admission", "second year", "diploma", "lateral"],
      response: () => `🔄 **Lateral Entry / Migration Admissions**

**Who Can Apply:**
✅ Diploma holders in Engineering (3-year diploma) → Direct 2nd year B.Tech
✅ B.Sc graduates → Direct 2nd year B.Tech (lateral entry)
✅ Students migrating from other universities

**Eligibility:**
• Diploma in relevant engineering branch (60%+ marks)
• Valid entrance score (JEE / CUET / University counselling)
• Seat availability in the desired branch

**Process:**
1. Apply at admissions.galgotiasuniversity.edu.in
2. Submit diploma/previous degree marksheets
3. Appear for counselling
4. Pay fees & confirm admission

📧 Contact: registrar@galgotiasuniversity.edu.in
🔗 Details: galgotiasuniversity.edu.in/p/lateral-entrymigration-admission`
    },

    international: {
      patterns: ["international", "foreign student", "nri", "abroad", "overseas", "visa", "international admission"],
      response: () => `🌍 **International Admissions at Galgotias University**

**We Welcome:**
• International students from 40+ countries
• NRI / PIO / OCI students
• SAARC and non-SAARC country students

**Process:**
1. Apply at: admissions.galgotiasuniversity.edu.in/international-application-form
2. Submit documents (transcripts, passport, photos)
3. Receive offer letter
4. Apply for Student Visa (with university support)
5. FRRO support on arrival

**Support Services:**
✈️ Pre & post-arrival assistance
🏠 Hostel accommodation priority
📚 Foundation & Bridge courses (English)
🤝 Dedicated International Students Cell
📋 Clubs for International Students

**Scholarships:**
• International Merit Scholarship: Up to 30% fee waiver

📧 International Office: galgotiasuniversity.edu.in/p/international/contact-us
📝 Apply: admissions.galgotiasuniversity.edu.in/international-application-form`
    },

    transport: {
      patterns: ["transport", "bus", "commute", "travel", "how to reach", "route", "distance", "परिवहन"],
      response: () => `🚌 **Transportation Services – Galgotias University**

**University Buses Available From:**
🏙️ Delhi (multiple pickup points)
🏢 Noida (Sector 18, 62, etc.)
🌇 Greater Noida (various sectors)
🛣️ Along Yamuna Expressway corridor

**Bus Features:**
✅ AC and non-AC options
✅ Regular timings aligned with class schedule
✅ CCTV-enabled buses
✅ Lady escorts in girls' buses

**Self-Transport:**
🚗 Car: Via Yamuna Expressway – easy highway access
🚕 Cab: Ola/Uber available (nearest metro: Botanical Garden/GNIDA sectors)
🚂 Train: Board at New Delhi/Hazrat Nizamuddin, then cab/auto

**Distance:**
• Connaught Place, Delhi: ~45 km
• Noida Sector 18: ~25 km
• Greater Noida Bus Stand: ~10 km

📋 Full route list: galgotiasuniversity.edu.in/p/admission/transportation-services`
    },
  };

  /* ─── State ──────────────────────────────────────────────────────────── */
  let sessionId = null;
  let isOpen = false;
  let isWaiting = false;
  let language = "en";
  let chatHistory = [];
  let suggestionsHidden = false;

  /* ─── DOM elements ───────────────────────────────────────────────────── */
  const trigger   = document.getElementById("galgoTrigger");
  const window_   = document.getElementById("galgoWindow");
  const messages  = document.getElementById("galgoMessages");
  const input     = document.getElementById("galgoInput");
  const sendBtn   = document.getElementById("galgoSend");
  const closeBtn  = document.getElementById("galgoClose");
  const clearBtn  = document.getElementById("clearChat");
  const langBtn   = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");
  const suggestions = document.getElementById("galgoSuggestions");

  /* ─── Utils ──────────────────────────────────────────────────────────── */
  function now() {
    return new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  }

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /** Convert simple markdown to HTML */
  function markdownToHtml(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/`(.*?)`/g, "<code>$1</code>")
      // Table: basic support
      .replace(/\|(.+)\|/g, (match) => {
        const cols = match.split("|").filter(c => c.trim() !== "");
        if (cols.every(c => c.trim().match(/^[-:]+$/))) return ""; // separator row
        const cells = cols.map(c => `<td>${c.trim()}</td>`).join("");
        return `<tr>${cells}</tr>`;
      })
      .replace(/<tr>/g, "<tr>") // tables already wrapped
      .replace(/\n/g, "<br />");
  }

  /** Auto-resize textarea */
  function autoResize() {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 120) + "px";
  }

  /** Scroll to bottom of messages */
  function scrollToBottom() {
    setTimeout(() => {
      messages.scrollTop = messages.scrollHeight;
    }, 50);
  }

  /* ─── Message Rendering ──────────────────────────────────────────────── */
  function renderMessage(role, text, timestamp) {
    const isBot = role === "bot";
    const div = document.createElement("div");
    div.className = `msg ${isBot ? "bot" : "user"}`;

    const avatarHtml = isBot
      ? `<div class="msg-avatar">GU</div>`
      : `<div class="msg-avatar">👤</div>`;

    const html = markdownToHtml(text);

    div.innerHTML = `
      ${avatarHtml}
      <div>
        <div class="msg-bubble">${html}</div>
        <div class="msg-time">${timestamp || now()}</div>
      </div>
    `;
    messages.appendChild(div);
    scrollToBottom();
    return div;
  }

  function showTyping() {
    const div = document.createElement("div");
    div.className = "msg bot";
    div.id = "typingIndicator";
    div.innerHTML = `
      <div class="msg-avatar">GU</div>
      <div class="typing-indicator">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    messages.appendChild(div);
    scrollToBottom();
  }

  function hideTyping() {
    const el = document.getElementById("typingIndicator");
    if (el) el.remove();
  }

  /* ─── Welcome message ────────────────────────────────────────────────── */
  function showWelcome() {
    const welcome = `👋 Hi! I'm **GalgoBot**, your AI assistant for **Galgotias University**.

I'm here to help with admissions, fees, courses, placements, campus life, and more — available **24/7**!

How can I assist you today? 😊`;
    renderMessage("bot", welcome);
  }

  /* ─── Local KB search ────────────────────────────────────────────────── */
  function searchLocalKB(query) {
    const q = query.toLowerCase().trim();
    for (const [key, item] of Object.entries(KB)) {
      if (item.patterns && item.patterns.some(p => q.includes(p))) {
        return item.response();
      }
    }
    // Second pass: partial matches
    for (const [key, item] of Object.entries(KB)) {
      if (item.patterns && item.patterns.some(p => p.split(" ").some(word => q.includes(word) && word.length > 3))) {
        return item.response();
      }
    }
    return null;
  }

  function defaultResponse() {
    return `I'm not sure I have specific information about that, but I'm here to help! 😊

You can ask me about:
• 🎓 **Admissions** – How to apply, eligibility, entrance exams
• 💰 **Fees & Scholarships** – Tuition & merit-based waivers
• 📚 **Programs** – B.Tech, MBA, BCA, Law, Ph.D & more
• 💼 **Placements** – Stats, top recruiters, internships
• 🏠 **Campus** – Hostel, sports, clubs, facilities
• 📍 **Contact & Location** – Address, email, how to reach

For specific queries, contact: **registrar@galgotiasuniversity.edu.in**
Or visit: **www.galgotiasuniversity.edu.in**`;
  }

  /* ─── API call to backend ────────────────────────────────────────────── */
  async function fetchFromBackend(message) {
    try {
      const res = await fetch(CONFIG.API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, session_id: sessionId, language }),
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      sessionId = data.session_id;
      return data.response;
    } catch (err) {
      console.warn("Backend unavailable, using local KB:", err.message);
      return null;
    }
  }

  /* ─── Main send handler ──────────────────────────────────────────────── */
  async function sendMessage(userText) {
    const text = (userText || input.value).trim();
    if (!text || isWaiting) return;

    // Hide suggestions after first message
    if (!suggestionsHidden) {
      suggestions.style.display = "none";
      suggestionsHidden = true;
    }

    input.value = "";
    autoResize();
    isWaiting = true;
    sendBtn.disabled = true;

    // Render user message
    renderMessage("user", text);
    chatHistory.push({ role: "user", text });

    // Show typing indicator with random delay
    const delay = CONFIG.TYPING_DELAY_MIN + Math.random() * (CONFIG.TYPING_DELAY_MAX - CONFIG.TYPING_DELAY_MIN);
    showTyping();

    // Try backend first, fallback to local KB
    let botResponse = null;
    if (CONFIG.USE_BACKEND) {
      [botResponse] = await Promise.all([
        fetchFromBackend(text),
        new Promise(r => setTimeout(r, delay)),
      ]);
    } else {
      await new Promise(r => setTimeout(r, delay));
    }

    // Use local KB if backend unavailable or returned null
    if (!botResponse) {
      botResponse = searchLocalKB(text) || defaultResponse();
    }

    hideTyping();
    renderMessage("bot", botResponse);
    chatHistory.push({ role: "bot", text: botResponse });

    // Keep history trimmed
    if (chatHistory.length > CONFIG.MAX_HISTORY) {
      chatHistory = chatHistory.slice(-CONFIG.MAX_HISTORY);
    }

    isWaiting = false;
    sendBtn.disabled = false;
    input.focus();
  }

  /* ─── Toggle open/close ──────────────────────────────────────────────── */
  function openChat() {
    isOpen = true;
    window_.classList.add("open");
    window_.setAttribute("aria-hidden", "false");
    trigger.querySelector(".open-icon").classList.add("hidden");
    trigger.querySelector(".close-icon").classList.remove("hidden");
    input.focus();
    scrollToBottom();
  }

  function closeChat() {
    isOpen = false;
    window_.classList.remove("open");
    window_.setAttribute("aria-hidden", "true");
    trigger.querySelector(".open-icon").classList.remove("hidden");
    trigger.querySelector(".close-icon").classList.add("hidden");
  }

  function toggleChat() {
    isOpen ? closeChat() : openChat();
  }

  /* ─── Clear session ──────────────────────────────────────────────────── */
  function clearSession() {
    messages.innerHTML = "";
    chatHistory = [];
    suggestionsHidden = false;
    suggestions.style.display = "flex";
    if (sessionId) {
      fetch(`${CONFIG.API_URL.replace("/chat", "/session/")}${sessionId}`, { method: "DELETE" }).catch(() => {});
      sessionId = null;
    }
    showWelcome();
  }

  /* ─── Language toggle ────────────────────────────────────────────────── */
  function toggleLanguage() {
    if (language === "en") {
      language = "hi";
      langLabel.textContent = "EN";
      renderMessage("bot", "🇮🇳 नमस्ते! अब मैं हिंदी में जवाब देने की कोशिश करूँगा। आप गालगोशियास यूनिवर्सिटी के बारे में क्या जानना चाहते हैं?");
    } else {
      language = "en";
      langLabel.textContent = "हि";
      renderMessage("bot", "🇬🇧 Switched back to English! How can I help you with Galgotias University?");
    }
  }

  /* ─── Event listeners ────────────────────────────────────────────────── */
  trigger.addEventListener("click", toggleChat);
  closeBtn.addEventListener("click", closeChat);
  clearBtn.addEventListener("click", clearSession);
  langBtn.addEventListener("click", toggleLanguage);

  sendBtn.addEventListener("click", () => sendMessage());

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  input.addEventListener("input", autoResize);

  // Suggestion chips
  document.querySelectorAll(".suggestion-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      sendMessage(chip.dataset.msg);
    });
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (isOpen && !document.getElementById("galgo-chat-widget").contains(e.target)) {
      closeChat();
    }
  });

  // Keyboard accessibility
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) closeChat();
  });

  /* ─── Init ───────────────────────────────────────────────────────────── */
  showWelcome();

  /* ─── Public API (for external use) ─────────────────────────────────── */
  window.galgoChat = {
    open: openChat,
    close: closeChat,
    toggle: toggleChat,
    sendMessage: sendMessage,
    clear: clearSession,
  };

  console.log("🤖 GalgoBot initialized! API:", CONFIG.USE_BACKEND ? CONFIG.API_URL : "Local KB only");

})();
