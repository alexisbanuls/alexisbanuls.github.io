(() => {
  const translations = {
    en: {
      "nav.about": "About",
      "nav.research": "Research",
      "nav.experience": "Experience",
      "nav.stack": "Stack",
      "nav.credentials": "Credentials",
      "nav.contact": "Contact",
      "hero.title": "AI Engineer · Machine Learning, 3D Vision, Cloud & DevOps · Robotics",
      "hero.lead": "AI Engineer focused on Machine Learning, Deep Learning, Transformers, Reinforcement Learning, Imitation Learning, and 3D Computer Vision, with hands-on experience in Cloud & DevOps (AWS, Azure, Google Cloud, Kubernetes, Docker, Terraform, and CI/CD).",
      "hero.ctaResearch": "Research & Publications",
      "hero.ctaCv": "Download CV (PDF)",
      "hero.ctaContact": "Contact",
      "about.title": "Profile",
      "about.c1Title": "AI & Robotics",
      "about.c1Body": "Research Staff in the GRAM Research Group at Universidad de Alcalá, developing AI algorithms (Machine Learning, Deep Learning, Transformers, Reinforcement Learning, Imitation Learning) and real-time ROS 2 pipelines for Social Navigation, 3D mapping, drone SLAM, and online 3D scene graphs.",
      "about.c2Title": "Cloud & DevOps",
      "about.c2Body": "Experience as Cloud & AI Infrastructure Architect & DevOps at NTT DATA, designing enterprise Cloud & AI reference architectures and secure AWS/Azure landing zones, building reusable Terraform (IaC) modules, and orchestrating containers on Kubernetes, Docker, and Helm.",
      "research.title": "Publications & Academic Exchange",
      "research.reviewBadge": "Under Review",
      "research.p0Desc": "2nd author (GRAM Research Group, UAH). Online hierarchical 3D Scene Graph generation (Floors → Rooms → Objects) from streaming RGB-D on a 3DGS SLAM backbone. Validated on HM3D-Sem & Matterport3D and deployed online at 4.6 FPS aboard a Hello Robot Stretch 3.",
      "research.lbrBadge": "Late Breaking Result",
      "research.p1Desc": "Co-authored with Rafael Flor (GRAM Research Group). Addresses real-time, unsupervised, online 3D room segmentation to enable structured semantic scene understanding for autonomous robots.",
      "research.talkBadge": "Invited Speaker",
      "research.p3Title": "Henan Polytechnic University & Zhixing Graduate Forum",
      "research.p3Desc": "Selected for the CEP international academic exchange program for researchers in China. Designed and delivered an English undergraduate technical lecture on structured 3D mapping, drone SLAM, and open-vocabulary robotics, plus a graduate seminar at the Zhixing Graduate Forum on Online 3D Scene Graphs and social navigation.",
      "exp.title": "Experience",
      "exp.e1Role": "Research Staff",
      "exp.e1Dates": "Nov 2025 – Present",
      "exp.e1Loc": "Madrid, Spain · Full-time · On-site",
      "exp.e1B1": "Develop AI algorithms (Machine Learning, Deep Learning, Transformers, Reinforcement Learning, Imitation Learning) and real-time ROS 2 pipelines for Social Navigation, 3D mapping, drone SLAM, online 3D scene graphs, and open-vocabulary robotics.",
      "exp.e1B2": "2nd author of O3DSG (under review at IEEE RA-L, Dec 2026) on a 3D Gaussian Splatting (3DGS) SLAM backbone, deployed at 4.6 FPS on a Hello Robot Stretch 3; co-authored an ICRA 2026 Late Breaking Result (ROOM-3D).",
      "exp.e1B3": "Engineer and evaluate ML, DL, RL, Imitation Learning, and low-latency inference pipelines in Python and MATLAB.",
      "exp.e2Dates": "Mar 2024 – Mar 2025",
      "exp.e2Loc": "Spain · Full-time · Hybrid",
      "exp.e2B1": "Designed and standardized enterprise Cloud & AI infrastructure reference architectures and secure landing zones on AWS and Azure, optimizing governance, scalability, and network connectivity.",
      "exp.e2B2": "Automated cloud and AI infrastructure provisioning and microservices deployment by engineering reusable Infrastructure as Code (IaC) modules with Terraform.",
      "exp.e2B3": "Orchestrated containerized application lifecycles using Docker, Kubernetes, and Helm, ensuring scalability and CI/CD pipelines.",
      "stack.title": "Technical Stack",
      "stack.s1Title": "AI",
      "stack.s2Title": "Cloud & AI Infrastructure",
      "stack.s3Title": "Systems & Software",
      "stack.s4Title": "Robotics",
      "cred.title": "Education & Certifications",
      "cred.eduTitle": "Education",
      "cred.meng": "Master of Engineering (MEng), Telecommunications Engineering (AI Specialization)",
      "cred.beng": "BEng in Telecommunications Engineering (Telematics)",
      "cred.certTitle": "Certifications & Languages",
      "cred.c1Meta": "Oct 2026 · ID: BC20000737100",
      "cred.verify": "Verify credential →",
      "cred.langEs": "Spanish: Native / Bilingual",
      "cred.langEn": "English: C1 Certified (British Council)",
      "contact.title": "Contact",
      "contact.desc": "Feel free to reach out via email, phone, LinkedIn, or GitHub.",
      "footer.note": "Madrid, Spain",
      "toast.copied": "Email copied to clipboard"
    },
    es: {
      "nav.about": "Perfil",
      "nav.research": "Investigación",
      "nav.experience": "Experiencia",
      "nav.stack": "Stack",
      "nav.credentials": "Formación",
      "nav.contact": "Contacto",
      "hero.title": "Ingeniero de IA · Machine Learning, Visión 3D, Cloud y DevOps · Robótica",
      "hero.lead": "Ingeniero de IA enfocado en Machine Learning, Deep Learning, Transformers, Reinforcement Learning, Imitation Learning y Visión por Computador 3D, con experiencia en Cloud y DevOps (AWS, Azure, Google Cloud, Kubernetes, Docker, Terraform y CI/CD).",
      "hero.ctaResearch": "Investigación y Publicaciones",
      "hero.ctaCv": "Descargar CV (PDF)",
      "hero.ctaContact": "Contacto",
      "about.title": "Perfil",
      "about.c1Title": "IA y Robótica",
      "about.c1Body": "Personal investigador en el Grupo GRAM de la Universidad de Alcalá, desarrollando algoritmos de IA (Machine Learning, Deep Learning, Transformers, Reinforcement Learning, Imitation Learning) y pipelines en tiempo real en ROS 2 para Navegación Social, mapeo 3D, Drone SLAM y online 3D scene graphs.",
      "about.c2Title": "Cloud y DevOps",
      "about.c2Body": "Experiencia como Cloud & AI Infrastructure Architect & DevOps en NTT DATA, diseñando arquitecturas de referencia de infraestructura Cloud e IA y landing zones seguras en AWS y Azure, módulos reutilizables en Terraform (IaC) y orquestación en Kubernetes, Docker y Helm.",
      "research.title": "Publicaciones e Intercambio Académico",
      "research.reviewBadge": "En revisión",
      "research.p0Desc": "Segundo autor (Grupo de Investigación GRAM, UAH). Generación online jerárquica de Scene Graphs 3D (Floors → Rooms → Objects) desde RGB-D en streaming sobre 3DGS SLAM. Validado en HM3D-Sem y Matterport3D y desplegado a 4,6 FPS en un Hello Robot Stretch 3.",
      "research.lbrBadge": "Late Breaking Result",
      "research.p1Desc": "Coautorado con Rafael Flor (Grupo de Investigación GRAM). Aborda la segmentación 3D online no supervisada de estancias en tiempo real para dotar a robots autónomos de comprensión semántica estructurada.",
      "research.talkBadge": "Ponente Invitado",
      "research.p3Title": "Henan Polytechnic University y Zhixing Graduate Forum",
      "research.p3Desc": "Seleccionado en el programa internacional de intercambio académico CEP para investigadores en China. Diseño e impartición en inglés de una clase técnica de grado sobre mapeo 3D estructurado, Drone SLAM y robótica open-vocabulary, además de un seminario de posgrado en el Zhixing Graduate Forum sobre Online 3D Scene Graphs y navegación social.",
      "exp.title": "Experiencia",
      "exp.e1Role": "Personal Investigador (Research Staff)",
      "exp.e1Dates": "Nov. 2025 – Actualidad",
      "exp.e1Loc": "Madrid, España · Jornada completa · Presencial",
      "exp.e1B1": "Desarrollo de algoritmos de IA (Machine Learning, Deep Learning, Transformers, Reinforcement Learning, Imitation Learning) y pipelines en tiempo real en ROS 2 para Navegación Social, mapeo 3D, Drone SLAM, online 3D scene graphs y robótica open-vocabulary.",
      "exp.e1B2": "Segundo autor de O3DSG (en revisión en IEEE RA-L, dic. 2026) sobre 3D Gaussian Splatting (3DGS) SLAM, desplegado a 4,6 FPS en Hello Robot Stretch 3; coautor del Late Breaking Result ROOM-3D en ICRA 2026.",
      "exp.e1B3": "Diseño y evaluación de pipelines de ML, DL, RL, Imitation Learning e inferencia de baja latencia en Python y MATLAB.",
      "exp.e2Dates": "Mar. 2024 – Mar. 2025",
      "exp.e2Loc": "España · Jornada completa · Híbrido",
      "exp.e2B1": "Diseño y estandarización de arquitecturas de referencia de infraestructura Cloud e IA y landing zones seguras en AWS y Azure para clientes empresariales, optimizando gobernanza, escalabilidad y conectividad de red.",
      "exp.e2B2": "Desarrollo de módulos reutilizables de Infraestructura como Código (IaC) con Terraform para automatizar el aprovisionamiento de infraestructura cloud e IA y el despliegue de microservicios en entornos empresariales.",
      "exp.e2B3": "Orquestación del ciclo de vida de aplicaciones en contenedores con Docker, Kubernetes y Helm, asegurando escalabilidad y pipelines CI/CD.",
      "stack.title": "Stack Técnico",
      "stack.s1Title": "IA",
      "stack.s2Title": "Cloud e Infraestructura IA",
      "stack.s3Title": "Sistemas y Software",
      "stack.s4Title": "Robótica",
      "cred.title": "Formación y Certificaciones",
      "cred.eduTitle": "Formación Académica",
      "cred.meng": "Máster en Ingeniería de Telecomunicación (Especialización en Inteligencia Artificial)",
      "cred.beng": "Grado en Ingeniería en Telecomunicaciones (Telemática)",
      "cred.certTitle": "Certificaciones e Idiomas",
      "cred.c1Meta": "Oct. 2026 · ID: BC20000737100",
      "cred.verify": "Verificar credencial →",
      "cred.langEs": "Español: Nativo / Bilingüe",
      "cred.langEn": "Inglés: C1 Certificado (British Council)",
      "contact.title": "Contacto",
      "contact.desc": "Puedes ponerte en contacto conmigo por correo, teléfono, LinkedIn o GitHub.",
      "footer.note": "Madrid, España",
      "toast.copied": "Correo copiado al portapapeles"
    }
  };

  const urlParams = new URLSearchParams(window.location.search);
  const langParam = urlParams.get("lang");
  const storedLang = localStorage.getItem("portfolioLang");
  const browserLang = (navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en";
  let currentLang = (langParam && translations[langParam])
    ? langParam
    : (storedLang && translations[storedLang] ? storedLang : browserLang);
  if (!translations[currentLang]) currentLang = "en";

  const langButtons = document.querySelectorAll(".lang-btn");
  const cvLink = document.getElementById("cvDownloadLink");
  const copyBtn = document.getElementById("copyEmailBtn");
  const toast = document.getElementById("toast");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function applyLanguage(lang, persist = false) {
    currentLang = lang;
    if (persist) {
      localStorage.setItem("portfolioLang", lang);
    }
    document.documentElement.lang = lang;

    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    if (cvLink) {
      cvLink.setAttribute(
        "href",
        lang === "es" ? "./assets/cv-alexis-banuls-es.pdf" : "./assets/cv-alexis-banuls-en.pdf"
      );
    }

    langButtons.forEach((btn) => {
      const btnLang = btn.getAttribute("data-lang");
      const active = btnLang === lang;
      btn.textContent = btnLang.toUpperCase();
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"), true);
    });
  });

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  let toastTimer = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("visible");
    }, 2400);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.getAttribute("data-email");
      try {
        await navigator.clipboard.writeText(email);
        showToast(translations[currentLang]["toast.copied"]);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  applyLanguage(currentLang);

  // Subtle 3D topological scene graph canvas
  const canvas = document.getElementById("sceneCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = [];
    const nodeCount = 34;

    for (let i = 0; i < nodeCount; i += 1) {
      const theta = (i / nodeCount) * Math.PI * 2;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const radius = 160 + (i % 3) * 35;
      nodes.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.cos(phi) * 0.72,
        z: radius * Math.sin(phi) * Math.sin(theta),
        amber: i % 7 === 0
      });
    }

    let angleY = 0.4;
    let angleX = 0.18;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener("mousemove", (e) => {
      if (reducedMotion) return;
      targetX = (e.clientX / window.innerWidth - 0.5) * 0.35;
      targetY = (e.clientY / window.innerHeight - 0.5) * 0.25;
    });

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project(node, w, h) {
      const cosY = Math.cos(angleY + targetX);
      const sinY = Math.sin(angleY + targetX);
      const cosX = Math.cos(angleX + targetY);
      const sinX = Math.sin(angleX + targetY);

      const x1 = node.x * cosY - node.z * sinY;
      const z1 = node.z * cosY + node.x * sinY;
      const y1 = node.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + node.y * sinX;

      const scale = 520 / (520 + z2);
      const centerX = w > 820 ? w * 0.74 : w * 0.52;
      const centerY = h * 0.46;

      return {
        x: centerX + x1 * scale,
        y: centerY + y1 * scale,
        scale,
        z: z2,
        amber: node.amber
      };
    }

    function draw() {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const projected = nodes.map((n) => project(n, w, h));

      for (let i = 0; i < projected.length; i += 1) {
        for (let j = i + 1; j < projected.length; j += 1) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const alpha = (1 - dist / 135) * 0.30;
            ctx.strokeStyle = `rgba(14, 116, 144, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      projected.forEach((p) => {
        const r = Math.max(1.5, 2.8 * p.scale);
        ctx.fillStyle = p.amber ? "rgba(217, 119, 6, 0.88)" : "rgba(14, 116, 144, 0.80)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reducedMotion) {
        angleY += 0.0024;
        requestAnimationFrame(draw);
      }
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }
})();
