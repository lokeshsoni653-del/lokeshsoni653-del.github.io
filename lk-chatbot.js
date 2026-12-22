/* Lokesh Kumar Sonaro Portfolio — Unified AI Chatbot Engine (v2026_v5) */
(function() {
  var CHAT_API_URL = 'https://lokesh-portfolio-bot.vercel.app/api/chat';
  var GREETING = "Hi! I'm Lokesh's AI assistant. Ask me about his 7 Live Systems (SynthPolis, VoltSense, Agri-Logistics IDAS, Dhatki-Agri-Intents, NexusOmni, S-Jeewlani, Cyber-Extortion Defense), 4 CERN Zenodo DOIs, National Idea Bank V entry, Minute Mirror op-ed, or 18 verified credentials! 🚀";

  var isOpen     = false;
  var isLoading  = false;
  var history    = [];
  var chipsShown = true;

  var toggle   = document.getElementById('lk-chat-toggle');
  var closeBtn = document.getElementById('lk-chat-close');
  var panel    = document.getElementById('lk-chat-panel');
  var messages = document.getElementById('lk-chat-messages');
  var input    = document.getElementById('lk-chat-input');
  var sendBtn  = document.getElementById('lk-chat-send');
  var chips    = document.getElementById('lk-chat-chips');
  var icon     = document.getElementById('lk-chat-icon');

  if (!toggle) return;

  function addMessage(text, role) {
    var div = document.createElement('div');
    div.className = 'lk-msg lk-msg--' + role;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }

  function showTyping() {
    var t = document.createElement('div');
    t.className = 'lk-typing';
    t.id = 'lk-typing';
    t.innerHTML = '<span></span><span></span><span></span>';
    messages.appendChild(t);
    messages.scrollTop = messages.scrollHeight;
  }

  function hideTyping() {
    var t = document.getElementById('lk-typing');
    if (t) t.remove();
  }

  function hideChips() {
    if (chips && chipsShown) {
      chips.style.display = 'none';
      chipsShown = false;
    }
  }

  function setLoading(state) {
    isLoading = state;
    if (sendBtn) sendBtn.disabled = state;
    if (input) input.disabled     = state;
    if (state) showTyping(); else hideTyping();
  }

  function hasAny(query, words) {
    for (var i = 0; i < words.length; i++) {
      if (query.indexOf(words[i]) !== -1) return true;
    }
    return false;
  }

  function getLocalKnowledgeAnswer(q) {
    var query = (q || '').toLowerCase();
    var hits = [];

    // 1. Minute Mirror Published Op-Ed
    if (hasAny(query, ['minute mirror', 'op-ed', 'oped', 'kitchen table', 'fuel cut', 'newspaper', 'press', 'commentary'])) {
      hits.push("Lokesh's op-ed 'Why Fuel Cuts Rarely Reach the Kitchen Table' was published in Minute Mirror on December 2, 2026 (minutemirror.com.pk/why-fuel-cuts-rarely-reach-the-kitchen-table-668344/). Categorized strictly as national press public commentary (separate from academic preprints), it examines Pakistan's asymmetric fuel-to-freight price ratchet and proposes automated bidirectional fare formulas tied to fortnightly petroleum notifications. See lokeshkumar.me/research.html#public-commentary.");
    }

    // 2. SynthPolis & VoltSense (New Dec 2026 Live Builds)
    if (hasAny(query, ['synthpolis', 'voltsense', 'pgvector', 'supabase', 'multi-agent', 'se602', 'hf space', 'spaces'])) {
      hits.push("Lokesh's live December 2026 engineering builds include SynthPolis (synthpolis.vercel.app) — a multi-agent AI simulation observatory built with Next.js, TypeScript, and Supabase PostgreSQL featuring Row-Level Security (RLS) and pgvector semantic memory — and VoltSense (huggingface.co/spaces/lokeshsonara/voltsense-se602), an interactive Python engineering telemetry and power analytics application hosted live on Hugging Face Spaces. See lokeshkumar.me/projects.html.");
    }

    // 3. The Broken Ladder / AI Fault Line
    if (hasAny(query, ['broken ladder', 'fault line', 'aifaultline', 'feudalism', 'whitepaper', 'labor', 'entry-level', '23959078', '23959079'])) {
      hits.push("'The Broken Ladder: Generative AI, Digital Feudalism, and the Structural Collapse of Entry-Level Tech Employment for Global South Graduates' (Nov 2026, v1 DOI: 10.5281/zenodo.23959079 | Zenodo Concept DOI: 10.5281/zenodo.23959078) is an open-access socio-technical whitepaper archived on CERN Zenodo and indexed in the open-research tracker AI Fault Line (aifaultline.com). It proposes a 4-pillar sovereign AI workforce and education policy framework.");
    }

    // 4. Dhatki NLP / Hugging Face Seed Dataset
    if (hasAny(query, ['dhatki', 'hugging face', 'huggingface', 'nlp', 'dialect', 'bpe', 'corpus', 'dataset', 'vernacular'])) {
      hits.push("Lokesh published the open-source MIT-licensed Dhatki agricultural intent seed dataset on Hugging Face (huggingface.co/datasets/lokeshsonara/dhatki-agri-intents) alongside a CERN Zenodo technical preprint (DOI: 10.5281/zenodo.23958454) exploring lexical/phonetic routing, custom vernacular tokenization, and quantized transformer pipelines for low-resource rural agricultural voice interfaces. Future multi-tehsil audio expansion and embedded benchmarks are planned for graduate research.");
    }

    // 5. Agri-Logistics IDAS / Edge IoT Blueprint / EPICS / National Idea Bank V
    if (hasAny(query, ['agri-idas', 'agriidas', 'idas', 'lora', 'iot', 'telemetry', 'epics', 'idea bank', 'aspire', 'osrm', 'fao-56', 'chowdhry'])) {
      hits.push("Agri-Logistics IDAS (agri-idas.tech | Blueprint DOI: 10.5281/zenodo.23970079) is Lokesh's offline-capable AgriTech web prototype combining OSRM road-aware routing, FAO-56 Penman-Monteith evapotranspiration scheduling, and a vernacular Sindhi/Dhatki voice workflow. It is accompanied by a solar-assisted ESP32/LoRa hardware telemetry architecture blueprint, an EPICS in IEEE community proposal mentored by Prof. Dr. Bhawani Shankar Chowdhry (MUET) with SPO Sindh, a joint SAU-MUET manuscript in preparation for an IEEE venue, and a submission to National Idea Bank V (ASPIRE Pakistan, In Review).");
    }

    // 6. Predatory Debt Policy Brief / Cyber-Extortion / APK Forensics / SPO
    if (hasAny(query, ['predatory', 'extortion', 'suicide', 'policy brief', 'blackmail', 'shewa', 'spo', 'fia', 'apk', 'forensic', 'cyber'])) {
      hits.push("Co-authored with Shewa Ram Suthar (Program Manager Sindh, SPO), 'Do States Eat Their Own? Predatory Debt, Digital Blackmail & Thar's Suicide Crisis' (CERN Zenodo Policy Brief, DOI: 10.5281/zenodo.23955391) examines Android APK permission topologies of unlicensed mobile loan apps alongside a three-tiered FIA cybercrime enforcement, SECP regulatory, and community mental health strategy.");
    }

    // 7. General Research, Publications, DOIs, ORCID, Google Scholar
    if (hits.length === 0 && hasAny(query, ['research', 'paper', 'publication', 'zenodo', 'doi', 'scholar', 'orcid', 'preprint', 'bibtex'])) {
      hits.push("Lokesh has 4 open-access, peer-citable records archived on CERN Zenodo with permanent DataCite DOIs (2026, distinct from peer-reviewed journal articles): (1) Agri-IDAS Edge Telemetry Blueprint (10.5281/zenodo.23970079), (2) Dhatki Low-Resource NLP Seed Dataset & Preprint (10.5281/zenodo.23958454 + Hugging Face MIT dataset), (3) The Broken Ladder Whitepaper (v1 DOI: 10.5281/zenodo.23959079 / Concept DOI: 10.5281/zenodo.23959078, indexed in the open-research tracker AI Fault Line), and (4) Thar Predatory Debt Policy Brief with Shewa Ram Suthar (10.5281/zenodo.23955391), plus a joint SAU-MUET manuscript in preparation for an IEEE venue and a Minute Mirror op-ed. ORCID: 0009-0006-6510-6393 | lokeshkumar.me/research.html.");
    }

    // 8. S-Jeewlani Jewellers & NexusOmni
    if (hasAny(query, ['jeewlani', 'gold', 'sarafa', 'jewel', 'bullion', 'nexusomni', 'nexus', 'legal', 'contract', 'fyp', 'capstone'])) {
      hits.push("Among Lokesh's 7 live Tier-1 systems are S-Jeewlani Jewellers (sjeewlanijewellers.com + Android app on Google Play Store — a commercial Next.js 15/TypeScript bullion platform with live Sindh Sarafa spot rate sync and WhatsApp alerts) and NexusOmni / ContractIQ (nexus-omni-tdue.vercel.app — his SAU BS-SE Capstone FYP for LLM legal contract clause extraction, liability triage, and downloadable audit reports).");
    }

    // 9. General Projects / Flagship Systems
    if (hits.length === 0 && hasAny(query, ['flagship', 'project', 'built', 'portfolio', 'catalog', 'tier'])) {
      hits.push("Lokesh organizes his portfolio into 2 transparent tiers: Tier 1 — 7 Live Research, AI & Production Systems (Agri-Logistics IDAS prototype & blueprint, Dhatki-Agri-Intents HF seed dataset, SynthPolis multi-agent AI observatory with Supabase RLS + pgvector, VoltSense HF Space, Cyber-Extortion Defense APK audit, S-Jeewlani Jewellers Web + Google Play Android app, and NexusOmni FYP); and Tier 2 — 5 clearly labeled Independent Educational Simulations (Sentinel Cyber SOC, Power Grid SCADA, Agri-Logistics IDAS Cloud, FuelWatch, and SmartBank 360 — NOT affiliated with any third-party corporation). See lokeshkumar.me/projects.html.");
    }

    // 10. Specific Independent Educational Simulations (Tier 2)
    if (hits.length === 0 && hasAny(query, ['simulation', 'prototype', 'sentinel', 'soc', 'scada', 'power grid', 'fuelwatch', 'smartbank'])) {
      hits.push("Alongside his 7 live Tier-1 systems, Lokesh showcases 5 clearly labeled self-initiated Independent Educational Simulations (NOT official corporate client work): (1) Sentinel Cyber SOC (security operations & RBAC/ISO 27001 simulation), (2) Power Grid SCADA (load dispatch & 50 Hz frequency simulation), (3) Agri-Logistics IDAS Cloud (NetworkX/Folium geospatial sandbox), (4) FuelWatch (fuel depot inventory HUD simulation), and (5) SmartBank 360 (branch liquidity & AML velocity simulation). See lokeshkumar.me/projects.html#simulations.");
    }

    // 11. Work Experience & Internships
    if (hasAny(query, ['experience', 'intern', 'alkhidmat', 'phc', 'hindu council', 'interns pakistan', 'work history'])) {
      hits.push("Lokesh has completed 3 internships: (1) Summer Intern — Volunteer Management Dept., Alkhidmat Foundation Pakistan (Jun–Aug 2026, 8 weeks, earned Achievement Award, Ref: AKFP/VM/2883); (2) Data, Operations & AI Intern, Pakistan Hindu Council (Mar–May 2026, Python/Pandas reporting pipelines, privacy anonymization & NLP/RAG tools); and (3) Web Development Intern, Interns Pakistan (Dec 2024–Jan 2025, front-end sprint delivery rated above expectations).");
    }

    // 12. Certifications, IEEE, Honors (18 Verified Credentials)
    if (hasAny(query, ['certif', 'ieee', 'ras', 'wie', 'lums', 'pepsico', 'google', 'ibm', 'deeplearning', 'michigan', 'award', 'honor', 'nestgen', 'course', 'credential'])) {
      hits.push("Lokesh holds 18 verified credentials & memberships across 8+ institutions: IEEE Student Member (#99402233, Karachi Section, valid through Dec 31, 2027) including IEEE Computer Society, IEEE Robotics & Automation Society (RAS), and IEEE Women in Engineering (WIE); LUMSx & PepsiCo Roshan Kal Academy (Business Communication & AI for Professionals, Oct 2026); Nestlé NESTGEN 2026 (16-Module Suite); Alkhidmat Achievement Award (Aug 2026); IEEE Karachi Section SAC Talk Series; University of Michigan Python; Google Foundations of Cybersecurity (ID: 3NZWPQQJBMQ5); Google Agile Essentials (ID: GZW3MCSAGXNX); IBM Software Engineering (ID: E42GWWF22X5S); DeepLearning.AI AI For Everyone; World Bank MSME Finance; PHC Internship; DigiSkills KFP; Interns Pakistan; National Talent Award; and SAU STEP.");
    }

    // 13. Recommendations & Mentorship
    if (hasAny(query, ['recommend', 'testimonial', 'endorse', 'talpur', 'magsi', 'shahzaib', 'professor', 'supervisor', 'mentor', 'referee'])) {
      hits.push("Lokesh is supported by Prof. Dr. Mir Sajjad Hussain Talpur (Director ITC, SAU Tandojam — noting his 3.65 peak GPA and strong modular systems maturity), Dr. Arif Hussain Magsi (Academic Coordinator, ITC, SAU — commending S-Jeewlani Jewellers Web + Google Play SDLC execution), Prof. Dr. Bhawani Shankar Chowdhry (S.I., Professor Emeritus & Advisor, MUET Jamshoro; IEEE Life Senior Member — research mentor on Agri-Logistics IDAS), Shewa Ram Suthar (Program Manager Sindh, SPO), and Shahzaib Khan (Founder, Interns Pakistan). Signed academic reference letters are submitted directly to university admissions committees. See lokeshkumar.me/testimonials.html.");
    }

    // 14. Technical Skills & Leadership
    if (hits.length === 0 && hasAny(query, ['python', 'skill', 'stack', 'language', 'tech', 'framework', 'cloud', 'react', 'next', 'leadership', 'wef'])) {
      hits.push("Lokesh's competencies span 4 core engineering domains plus technical leadership: (1) AI, Low-Resource NLP & Agentic Systems (Python, Hugging Face, RAG/multi-agent orchestration, pgvector, Gemini API, Pandas/NumPy); (2) Cybersecurity, Privacy & APK Forensics (Android permission auditing, data anonymization, RBAC, Google Cybersecurity); (3) Edge IoT & Geospatial Systems (OSRM road-aware routing, FAO-56 modeling, ESP32/LoRa blueprint design, NetworkX, Folium/Leaflet GIS); (4) Full-Stack & Cloud Engineering (Next.js 15, React, TypeScript, Supabase PostgreSQL RLS, SQLite, Android Google Play, Vercel, Docker, Git). See lokeshkumar.me/skills.html.");
    }

    // 15. Education & Academic Record (2023–Expected July 2027, Sem 1–7 Passed)
    if (hasAny(query, ['education', 'college', 'university', 'sau', 'itc', 'gpa', 'cgpa', 'marks', 'hsc', 'ssc', 'degree', 'graduat', 'semester', 'eng 375'])) {
      hits.push("Lokesh Kumar Sonaro is a Final-Year BS Software Engineering student at Information Technology Centre (ITC), Sindh Agriculture University (SAU), Tandojam (2023 – Expected July 2027; Reg. No. 2K22-SE-42). Semesters 1–7 passed (Dec 2026), with CGPA 3.00 / 4.00, peak Semester 6 GPA 3.65 / 4.00, and official English Medium of Instruction certification (SAU Notification No. ENG 375). Pre-university: HSC-II Pre-Medical (2020–2022, Improved 2023) at Sadique Faqeer Govt. Boys Degree College Mithi / BISE Mirpurkhas — 1,036 / 1,100 (94.18%, Grade A-1); SSC-II (2020) — 611 / 850 (71.88%, Grade A).");
    }

    // 16. Contact, Availability, Resume
    if (hits.length === 0 && hasAny(query, ['contact', 'email', 'phone', 'whatsapp', 'hire', 'job', 'available', 'resume', 'cv', 'linkedin', 'github'])) {
      hits.push("Lokesh Kumar Sonaro is open to international MSc research fellowships, graduate admissions, research collaborations, and software engineering roles in AI/Data Science, Edge IoT, Cybersecurity, and Cloud Systems upon BS completion (July 2027). Email: lokeshsoni653@gmail.com | LinkedIn: linkedin.com/in/lokesh-kumar-sonaro | ORCID: 0009-0006-6510-6393 | Public CV PDF: lokeshkumar.me/resume.html | Contact form: lokeshkumar.me/contact.html.");
    }

    if (hits.length > 0) {
      return hits.slice(0, 2).join('\n\n');
    }

    // Default response
    return "Lokesh Kumar Sonaro (ORCID: 0009-0006-6510-6393 | IEEE Student Member #99402233: RAS, CS & WIE) is a Final-Year BS Software Engineering student at ITC, Sindh Agriculture University, Tandojam (2023 – Expected July 2027; Semesters 1–7 passed). Ask me about his 7 Live Systems (SynthPolis, VoltSense, Agri-Logistics IDAS, Dhatki-Agri-Intents, NexusOmni, S-Jeewlani, Cyber-Extortion Defense), 4 CERN Zenodo DOIs, National Idea Bank V submission, Minute Mirror op-ed, 18 verified credentials, or contact details!";
  }

  function openChat() {
    isOpen = true;
    if (panel) {
      panel.classList.add('open');
      panel.setAttribute('aria-hidden', 'false');
    }
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    if (icon) icon.textContent = '✕';

    if (typeof requestAnimationFrame !== 'undefined') {
      requestAnimationFrame(function() { if (input) input.focus(); });
    } else {
      setTimeout(function() { if (input) input.focus(); }, 50);
    }

    if (messages && messages.children.length === 0) {
      addMessage(GREETING, 'bot');
    }
  }

  function closeChat() {
    isOpen = false;
    if (panel) {
      panel.classList.remove('open');
      panel.setAttribute('aria-hidden', 'true');
    }
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (icon) icon.textContent = '💬';
  }

  function handleToggleClick(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    isOpen ? closeChat() : openChat();
  }

  if (toggle) toggle.addEventListener('click', handleToggleClick);

  if (closeBtn) {
    closeBtn.addEventListener('click', function(e) {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      closeChat();
    });
  }

  document.addEventListener('click', function(e) {
    if (isOpen && panel && toggle && !panel.contains(e.target) && !toggle.contains(e.target)) {
      closeChat();
    }
  });

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && isOpen) closeChat();
  });

  function sendMessage(text) {
    text = (text || (input ? input.value : '') || '').trim();
    if (!text || isLoading) return;
    if (input) input.value = '';
    hideChips();

    addMessage(text, 'user');
    setLoading(true);

    var recentHistory = history.slice(-10);
    var controller = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    var timeoutId = controller ? setTimeout(function() { controller.abort(); }, 6000) : null;

    fetch(CHAT_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, history: recentHistory }),
      signal: controller ? controller.signal : undefined
    })
    .then(function(res) {
      if (timeoutId) clearTimeout(timeoutId);
      if (res.status === 429) {
        return res.json().then(function(d) { return { answer: d.error || "Hourly limit reached. Please email lokeshsoni653@gmail.com!" }; });
      }
      if (!res.ok) throw new Error('API HTTP error ' + res.status);
      return res.json();
    })
    .then(function(data) {
      setLoading(false);
      var answer = (data && data.answer) ? data.answer : getLocalKnowledgeAnswer(text);
      addMessage(answer, 'bot');
      history.push({ role: 'user', text: text });
      history.push({ role: 'bot',  text: answer });
      if (history.length > 20) history = history.slice(-20);
    })
    .catch(function() {
      if (timeoutId) clearTimeout(timeoutId);
      setLoading(false);
      var fallbackAnswer = getLocalKnowledgeAnswer(text);
      addMessage(fallbackAnswer, 'bot');
      history.push({ role: 'user', text: text });
      history.push({ role: 'bot',  text: fallbackAnswer });
      if (history.length > 20) history = history.slice(-20);
    });
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', function(e) {
      if (e) { e.preventDefault(); e.stopPropagation(); }
      sendMessage();
    });
  }

  if (input) {
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
    });
  }

  if (chips) {
    chips.querySelectorAll('.lk-chip').forEach(function(chip) {
      chip.addEventListener('click', function(e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        var q = this.getAttribute('data-q');
        if (q) { openChat(); sendMessage(q); }
      });
    });
  }
})();
