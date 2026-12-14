(function () {
  const translations = {
    en: {
      navHome: "Home",
      navAbout: "About",
      navSkills: "Skills",
      navResume: "Resume",
      navPortfolio: "Portfolio",
      navContact: "Contact",
      heroWelcome: "Welcome",
      heroName: "Rodrigo Mauro Muñoz",
      heroLead: "AI Developer · LLM Integration (Claude API) · RAG & Embeddings · React Native & Node.js",
      heroDownload: "Download CV",
      heroContact: "Talk With Me",
      heroStatus: "Open to remote, hybrid and on-site opportunities.",
      aboutKicker: "AI-First Profile",
      aboutTitle: "About Me",
      aboutIntro: "Software engineering, LLM integration and real-world operational leadership.",
      microRoleLabel: "Current Role",
      microRoleValue: "CuyIT - Full Stack & AI Developer",
      microFocusLabel: "Main Focus",
      microFocusValue: "LLM integration, real-time dispatch and mobile apps",
      courseStatus: "Completed",
      courseTitle: "Generative AI Engineering Professional Certificate",
      courseDesc: "16 courses: Python, ML, transformers, RAG, LangChain and AI agents. Final project: a RAG chatbot over PDF documents.",
      aboutHeadline: "Hello! I'm Rodrigo Mauro Muñoz.",
      aboutText1: "AI & Full Stack Developer with 3+ years in fintech and startups. I built CuyIT from scratch (4,000+ users) and Rayo, its AI assistant powered by the Claude API.",
      aboutText2: "I combine software engineering with HSE leadership to ship products that work for real users and real operations.",
      signal1Label: "Latest Launch",
      signal1Desc: "Real-time services app with 4,000+ users and an AI assistant. Featured in 6 local media outlets.",
      signal2Label: "Latest Websites",
      signal2Desc: "Brand and corporate websites.",
      signal3Label: "Proof of Execution",
      signal3Strong: "Enterprise, startups and field operations",
      signal3Desc: "From FIS fintech modules to industrial projects.",
      recordLabel: "World record renewable project:",
      recordVideo: "Project Video",
      infoPhone: "Phone:",
      infoEmail: "Email:",
      infoProfile: "Profile:",
      infoProfileValue: "AI Developer · Full Stack Developer",
      infoStudy: "Languages:",
      infoStudyValue: "Spanish (native) · English (full professional proficiency)",
      skillsTitle: "AI + Engineering Stack",
      skillsSubtitle: "Tools I use to build AI features, web platforms and mobile apps.",
      servicesTitle: "What I Build",
      servicesSubtitle: "AI features, websites and apps.",
      servicePill1: "AI Systems",
      serviceTitle1: "LLM features, assistants and AI-enhanced user flows",
      serviceDesc1: "Claude API, structured output, embeddings search and cost controls. In production at CuyIT.",
      servicePill2: "Web Experiences",
      serviceTitle2: "Websites for brands, experts and companies",
      serviceDesc2: "Corporate sites and personal brands with clear design and good performance.",
      servicePill3: "Apps & Platforms",
      serviceTitle3: "Mobile apps, web apps and scalable business systems",
      serviceDesc3: "React Native, Node.js, MongoDB, Angular and .NET, with payments, maps and real-time features.",
      aiLabTitle: "Advanced AI Engineering Track",
      aiLabSubtitle: "From the IBM certificate to real products.",
      aiNode1: "Reliable prompts and context control.",
      aiNode2: "Retrieval with embeddings and vector stores.",
      aiNode3: "Backends for AI-powered apps.",
      aiNode4: "Model architectures and fine-tuning basics.",
      aiNode5: "Validating and improving AI outputs.",
      aiNode6: "Safer, cleaner AI product decisions.",
      aiSideKicker: "AI in Production",
      aiSideTitle: "Rayo: the AI assistant inside CuyIT",
      aiSideText1: "Understands requests by text, voice or photo and turns them into a booking: service, urgency, budget and follow-up questions.",
      aiSideText2: "Embeddings and rules solve most requests for free; Claude handles the hard ones. Every answer is checked against the real catalog, with usage and spend limits.",
      ctaAvailable: "Open to AI Developer and Full Stack roles.",
      ctaHire: "Hire Me",
      resumeSubtitle: "Education and experience.",
      workKicker: "Latest Projects",
      workTitle: "AI-ready websites and app launches",
      workSubtitle: "My latest launches.",
      launchCuyit: "Real-time services app with 4,000+ users on Android, iOS and web.",
      launchDario: "Authority-driven website built to elevate positioning, trust and digital presence.",
      launchSe: "Consulting website with stronger identity, structure and a more credible digital presentation.",
      marqueeSitesTitle: "Websites in motion",
      marqueeSitesDesc: "Drag with the mouse to explore and click any card to open it.",
      marqueeAppsTitle: "Apps in motion",
      marqueeAppsDesc: "Drag with the mouse and click any screen to open the product.",
      contactTitle: "Contact",
      contactSubtitle: "Open to AI Developer, full stack and digital product opportunities.",
      contactPhone: "Phone",
      contactEmail: "Email",
      contactAddress: "Address",
      contactCtaTitle: "Looking for a developer who ships AI features to production?",
      contactCtaText: "Let's build something useful for real users.",
      contactCtaEmail: "Email Me",
      agentToggle: "AI Agent",
      agentTitle: "Tell me what you need and I will guide the next step",
      agentProfileText: "Direct assistant for AI, websites, mobile apps and job opportunities.",
      agentGreeting: "Tell me if you need AI, a website, a mobile app or want to hire me.",
      agentPlaceholder: "Write your message...",
      agentSend: "Send to email",
      pressKicker: "In the Press",
      pressRead: "Read article ↗",
      pressLead: "Interviews and articles about Rodrigo and CuyIT."
    },
    es: {
      navHome: "Inicio",
      navAbout: "Sobre mí",
      navSkills: "Skills",
      navResume: "CV",
      navPortfolio: "Portfolio",
      navContact: "Contacto",
      heroWelcome: "Bienvenido",
      heroName: "Rodrigo Mauro Muñoz",
      heroLead: "AI Developer · Integración de LLMs (API de Claude) · RAG y Embeddings · React Native y Node.js",
      heroDownload: "Descargar CV",
      heroContact: "Hablemos",
      heroStatus: "Abierto a oportunidades remotas, híbridas y presenciales.",
      aboutKicker: "Perfil AI-First",
      aboutTitle: "Sobre mí",
      aboutIntro: "Ingeniería de software, integración de LLMs y liderazgo operativo real.",
      microRoleLabel: "Rol actual",
      microRoleValue: "CuyIT - Desarrollador Full Stack & IA",
      microFocusLabel: "Foco principal",
      microFocusValue: "integración de LLMs, despacho en tiempo real y apps mobile",
      courseStatus: "Completado",
      courseTitle: "Certificado Profesional en Generative AI Engineering",
      courseDesc: "16 cursos: Python, ML, transformers, RAG, LangChain y agentes de IA. Proyecto final: un chatbot con RAG sobre documentos PDF.",
      aboutHeadline: "Hola, soy Rodrigo Mauro Muñoz.",
      aboutText1: "Desarrollador Full Stack & IA con más de 3 años en fintech y startups. Creé CuyIT desde cero (más de 4.000 usuarios) y Rayo, su asistente de IA con la API de Claude.",
      aboutText2: "Combino ingeniería de software con liderazgo en Higiene y Seguridad para lanzar productos que funcionan para usuarios y operaciones reales.",
      signal1Label: "Último lanzamiento",
      signal1Desc: "App de servicios en tiempo real con más de 4.000 usuarios y asistente de IA. Salió en 6 medios locales.",
      signal2Label: "Últimas webs",
      signal2Desc: "Webs de marca y corporativas.",
      signal3Label: "Prueba de ejecución",
      signal3Strong: "Enterprise, startups y operaciones reales",
      signal3Desc: "Desde módulos fintech en FIS hasta proyectos industriales.",
      recordLabel: "Proyecto récord mundial en renovables:",
      recordVideo: "Video del proyecto",
      infoPhone: "Teléfono:",
      infoEmail: "Email:",
      infoProfile: "Perfil:",
      infoProfileValue: "AI Developer · Desarrollador Full Stack",
      infoStudy: "Idiomas:",
      infoStudyValue: "Español (nativo) · Inglés (nivel profesional completo)",
      skillsTitle: "Stack de IA + Ingeniería",
      skillsSubtitle: "Herramientas que uso para crear features de IA, plataformas web y apps mobile.",
      servicesTitle: "Qué construyo",
      servicesSubtitle: "Features de IA, webs y apps.",
      servicePill1: "Sistemas IA",
      serviceTitle1: "Features con LLMs, asistentes y flujos potenciados por IA",
      serviceDesc1: "API de Claude, salida estructurada, búsqueda con embeddings y control de costos. En producción en CuyIT.",
      servicePill2: "Experiencias Web",
      serviceTitle2: "Sitios para marcas, expertos y empresas",
      serviceDesc2: "Sitios corporativos y marcas personales con diseño claro y buena performance.",
      servicePill3: "Apps y Plataformas",
      serviceTitle3: "Apps mobile, web apps y sistemas escalables",
      serviceDesc3: "React Native, Node.js, MongoDB, Angular y .NET, con pagos, mapas y tiempo real.",
      aiLabTitle: "Track Avanzado de Ingeniería en IA",
      aiLabSubtitle: "Del certificado de IBM a productos reales.",
      aiNode1: "Prompts confiables y control de contexto.",
      aiNode2: "Recuperación con embeddings y bases vectoriales.",
      aiNode3: "Backends para apps con IA.",
      aiNode4: "Arquitecturas de modelos y bases de fine-tuning.",
      aiNode5: "Validar y mejorar las salidas de IA.",
      aiNode6: "Decisiones de producto con IA más seguras.",
      aiSideKicker: "IA en producción",
      aiSideTitle: "Rayo: el asistente de IA de CuyIT",
      aiSideText1: "Entiende pedidos por texto, voz o foto y los convierte en una contratación: servicio, urgencia, presupuesto y preguntas.",
      aiSideText2: "Embeddings y reglas resuelven la mayoría gratis; Claude se ocupa de los difíciles. Cada respuesta se verifica contra el catálogo real, con límites de uso y gasto.",
      ctaAvailable: "Disponible para roles de AI Developer y Full Stack.",
      ctaHire: "Contratame",
      resumeSubtitle: "Formación y experiencia.",
      workKicker: "Últimos proyectos",
      workTitle: "Websites y apps listas para IA",
      workSubtitle: "Mis últimos lanzamientos.",
      launchCuyit: "App de servicios en tiempo real con más de 4.000 usuarios en Android, iOS y web.",
      launchDario: "Sitio orientado a autoridad personal, confianza y presencia digital más fuerte.",
      launchSe: "Website de consultora con identidad más sólida, mejor estructura y presentación digital más creíble.",
      marqueeSitesTitle: "Websites en movimiento",
      marqueeSitesDesc: "Arrastrá con el mouse para explorar y hacé click en cualquier card para abrirla.",
      marqueeAppsTitle: "Apps en movimiento",
      marqueeAppsDesc: "Arrastrá con el mouse y hacé click en cualquier pantalla para abrir el producto.",
      contactTitle: "Contacto",
      contactSubtitle: "Abierto a oportunidades como AI Developer, full stack y productos digitales.",
      contactPhone: "Teléfono",
      contactEmail: "Email",
      contactAddress: "Ubicación",
      contactCtaTitle: "¿Buscás un desarrollador que lleve features de IA a producción?",
      contactCtaText: "Construyamos algo útil para usuarios reales.",
      contactCtaEmail: "Escribirme",
      agentToggle: "Agente IA",
      agentTitle: "Contame qué necesitás y te guío al siguiente paso",
      agentProfileText: "Asistente directo para IA, websites, apps mobile y oportunidades laborales.",
      agentGreeting: "Contame si necesitás IA, una web, una app mobile o si querés contratarme.",
      agentPlaceholder: "Escribí tu mensaje...",
      agentSend: "Enviar por email",
      pressKicker: "En los medios",
      pressRead: "Leer nota ↗",
      pressLead: "Entrevistas y notas sobre Rodrigo y CuyIT."
    }
  };

  const agentSuggestionMap = {
    en: [
      { label: "AI solution", prompt: "I need an AI solution" },
      { label: "Website", prompt: "I need a website" },
      { label: "App", prompt: "I need a web or mobile app" },
      { label: "Hire Rodrigo", prompt: "I want to hire Rodrigo" }
    ],
    es: [
      { label: "Solucion IA", prompt: "Necesito una solucion de IA" },
      { label: "Website", prompt: "Necesito una web" },
      { label: "App", prompt: "Necesito una app web o mobile" },
      { label: "Contratar", prompt: "Quiero contratar a Rodrigo" }
    ]
  };

  const root = document.body;
  const html = document.documentElement;
  const langButtons = document.querySelectorAll("[data-lang-option]");
  const textNodes = document.querySelectorAll("[data-i18n]");
  const placeholderNodes = document.querySelectorAll("[data-i18n-placeholder]");
  const agentShell = document.querySelector(".ai-agent-shell");
  const agentToggle = document.getElementById("aiAgentToggle");
  const agentClose = document.getElementById("aiAgentClose");
  const agentThread = document.getElementById("aiAgentThread");
  const agentInput = document.getElementById("aiAgentInput");
  const agentSend = document.getElementById("aiAgentSend");
  const agentChips = document.querySelectorAll(".agent-chip");
  const dragCarousels = document.querySelectorAll("[data-carousel]");
  let audioContext = null;

  function playSound(kind) {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioContext) audioContext = new Ctx();
      const now = audioContext.currentTime;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.type = "sine";
      oscillator.frequency.value = kind === "send" ? 660 : 520;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.06, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      oscillator.start(now);
      oscillator.stop(now + 0.24);
    } catch (error) {
      void error;
    }
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    root.setAttribute("data-lang", lang);
    html.setAttribute("lang", lang === "es" ? "es" : "en");
    localStorage.setItem("portfolio-lang", lang);

    textNodes.forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) node.textContent = dict[key];
    });

    placeholderNodes.forEach((node) => {
      const key = node.getAttribute("data-i18n-placeholder");
      if (dict[key]) node.setAttribute("placeholder", dict[key]);
    });

    langButtons.forEach((button) => {
      button.classList.toggle("active", button.getAttribute("data-lang-option") === lang);
    });

    const chipContent = agentSuggestionMap[lang] || agentSuggestionMap.en;
    agentChips.forEach((chip, index) => {
      const item = chipContent[index];
      if (item) {
        chip.textContent = item.label;
        chip.setAttribute("data-agent-prompt", item.prompt);
      }
    });
  }

  function addAgentBubble(message, type) {
    if (!agentThread) return;
    const bubble = document.createElement("div");
    bubble.className = `agent-bubble ${type === "user" ? "agent-bubble-user" : "agent-bubble-bot"}`;
    bubble.textContent = message;
    agentThread.appendChild(bubble);
    agentThread.scrollTop = agentThread.scrollHeight;
  }

  function currentLang() {
    return root.getAttribute("data-lang") || "en";
  }

  function buildAgentReply(prompt) {
    const lang = currentLang();
    const value = prompt.toLowerCase();

    if (value.includes("ia") || value.includes("ai")) {
      return lang === "es"
        ? "Perfecto. Rodrigo integra LLMs en productos reales (API de Claude, salida estructurada, embeddings, RAG) como el asistente Rayo de CuyIT. Si querés avanzar, dejale tu objetivo y presupuesto estimado."
        : "Perfect. Rodrigo integrates LLMs into real products (Claude API, structured output, embeddings, RAG), like the Rayo assistant in CuyIT. If you want to move forward, leave your goal and estimated budget.";
    }

    if (value.includes("web") || value.includes("website")) {
      return lang === "es"
        ? "Genial. Rodrigo desarrolla websites para marcas personales, empresas y consultoras. Si querés avanzar, contale qué tipo de presencia necesitás, fecha ideal y referencias visuales."
        : "Great. Rodrigo builds websites for personal brands, companies and consultancies. To move forward, tell him what kind of presence you need, ideal timeline and visual references.";
    }

    if (value.includes("app") || value.includes("mobile")) {
      return lang === "es"
        ? "Buen enfoque. Rodrigo trabaja en ecosistemas web + mobile como CuyIT, con pagos, geolocalización, tiempo real y arquitectura escalable. Podés contarle si necesitás MVP, app interna o producto comercial."
        : "Good direction. Rodrigo works on web + mobile ecosystems like CuyIT, with payments, geolocation, real-time features and scalable architecture. You can tell him if you need an MVP, an internal app or a commercial product.";
    }

    if (value.includes("hire") || value.includes("contratar")) {
      return lang === "es"
        ? "Rodrigo está buscando un puesto como AI Developer o Full Stack Developer (remoto, híbrido o presencial). Podés escribirle por mail o llamarlo al +54 9 2645273116 para avanzar directo."
        : "Rodrigo is looking for an AI Developer or Full Stack Developer role (remote, hybrid or on-site). You can email him or call +54 9 2645273116 to move forward directly.";
    }

    return lang === "es"
      ? "Cuanto mejor expliques qué querés lograr, mejor te guío. Podés contarme si buscás IA, una web, una app, automatización o si querés contratar a Rodrigo."
      : "The clearer you are about what you want to achieve, the better I can guide you. You can tell me if you need AI, a website, an app, automation or want to hire Rodrigo.";
  }

  function openAgent() {
    if (!agentShell) return;
    agentShell.classList.add("open");
    playSound("open");
  }

  function closeAgent() {
    if (!agentShell) return;
    agentShell.classList.remove("open");
  }

  function handleAgentPrompt(prompt) {
    if (!prompt) return;
    openAgent();
    addAgentBubble(prompt, "user");
    window.setTimeout(() => addAgentBubble(buildAgentReply(prompt), "bot"), 180);
  }

  function setupDragCarousel(carousel) {
    const track = carousel.querySelector(".drag-carousel-track");
    if (!track) return;
    if (!carousel.dataset.loopReady) {
      track.innerHTML += track.innerHTML;
      carousel.dataset.loopReady = "true";
    }

    let isDown = false;
    let startX = 0;
    let startScrollLeft = 0;
    let moved = false;
    let rafId = 0;
    const direction = carousel.dataset.direction === "right" ? -1 : 1;
    const speed = Number(carousel.dataset.speed || 0.35);

    const wrapScroll = () => {
      const half = track.scrollWidth / 2;
      if (!half) return;
      if (carousel.scrollLeft >= half) carousel.scrollLeft -= half;
      if (carousel.scrollLeft <= 0) carousel.scrollLeft += half;
    };

    const tick = () => {
      if (!isDown) {
        carousel.scrollLeft += speed * direction;
        wrapScroll();
      }
      rafId = window.requestAnimationFrame(tick);
    };

    carousel.addEventListener("mousedown", (event) => {
      isDown = true;
      moved = false;
      startX = event.pageX;
      startScrollLeft = carousel.scrollLeft;
      carousel.classList.add("dragging");
    });

    window.addEventListener("mouseup", () => {
      isDown = false;
      carousel.classList.remove("dragging");
    });

    carousel.addEventListener("mouseleave", () => {
      isDown = false;
      carousel.classList.remove("dragging");
    });

    carousel.addEventListener("mousemove", (event) => {
      if (!isDown) return;
      event.preventDefault();
      const walk = event.pageX - startX;
      if (Math.abs(walk) > 4) moved = true;
      carousel.scrollLeft = startScrollLeft - walk;
      wrapScroll();
    });

    carousel.querySelectorAll("a").forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        if (moved) {
          event.preventDefault();
          moved = false;
        }
      });
    });

    if (direction < 0) {
      carousel.scrollLeft = track.scrollWidth / 2;
    }

    rafId = window.requestAnimationFrame(tick);
    carousel.dataset.rafId = String(rafId);
  }

  if (agentToggle) {
    agentToggle.addEventListener("click", () => {
      if (agentShell.classList.contains("open")) {
        closeAgent();
      } else {
        openAgent();
      }
    });
  }

  if (agentClose) {
    agentClose.addEventListener("click", closeAgent);
  }

  agentChips.forEach((chip) => {
    chip.addEventListener("click", () => handleAgentPrompt(chip.getAttribute("data-agent-prompt")));
  });

  if (agentSend) {
    agentSend.addEventListener("click", () => {
      const lang = currentLang();
      const prompt = agentInput && agentInput.value.trim()
        ? agentInput.value.trim()
        : (lang === "es" ? "Hola Rodrigo, quiero hablar con vos sobre un proyecto." : "Hi Rodrigo, I want to talk with you about a project.");

      handleAgentPrompt(prompt);
      playSound("send");

      const subject = lang === "es" ? "Consulta desde tu portfolio" : "Inquiry from your portfolio";
      const body = lang === "es"
        ? `Hola Rodrigo,%0D%0A%0D%0ATe escribo desde tu portfolio.%0D%0A%0D%0AMensaje:%0D%0A${encodeURIComponent(prompt)}%0D%0A%0D%0AMi objetivo es:%0D%0A`
        : `Hi Rodrigo,%0D%0A%0D%0AI'm reaching out from your portfolio.%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(prompt)}%0D%0A%0D%0AMy goal is:%0D%0A`;

      if (agentInput) agentInput.value = "";

      window.setTimeout(() => {
        window.location.href = `mailto:munozrodrigomauro@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
      }, 260);
    });
  }

  if (agentInput) {
    agentInput.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
        event.preventDefault();
        agentSend.click();
      }
    });
  }

  langButtons.forEach((button) => {
    button.addEventListener("click", () => applyLanguage(button.getAttribute("data-lang-option")));
  });

  dragCarousels.forEach(setupDragCarousel);
  applyLanguage(localStorage.getItem("portfolio-lang") || "en");
})();
