document.addEventListener('DOMContentLoaded', () => {
  // 1. Subtle Binary Matrix Background
  const canvas = document.getElementById('binaryCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const fontSize = 14;
    let columns = 0;
    let drops = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };

    resize();
    window.addEventListener('resize', resize);

    const drawMatrix = () => {
      ctx.fillStyle = 'rgba(9, 13, 22, 0.08)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      for (let i = 0; i < drops.length; i++) {
        const bit = Math.random() > 0.5 ? '1' : '0';
        ctx.fillStyle = i % 5 === 0 ? '#a855f7' : '#4338ca';
        ctx.fillText(bit, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.985) {
          drops[i] = 0;
        }
        drops[i] += 0.45;
      }
      requestAnimationFrame(drawMatrix);
    };
    requestAnimationFrame(drawMatrix);
  }

  // 2. Internationalization (ES / EN) & Typing Effect
  const translations = {
    es: {
      meta: {
        description: 'Portafolio profesional de Jose Torrez — Full-Stack Developer, Ingeniero en Sistemas, Especialista en Laravel + Vue.js/Inertia.js y DevOps.',
        navToggleLabel: 'Abrir menú',
        navLabel: 'Navegación principal',
        filterLabel: 'Filtrar proyectos'
      },
      typing: [
        'Desarrollador Full-Stack e Ingeniero en Sistemas',
        'Especialista en Laravel + Vue.js + Inertia.js',
        'DevOps e Infraestructura Cloud',
        'Construyendo software escalable y confiable'
      ],
      text: {
        'nav.home': 'Inicio',
        'nav.about': 'Sobre Mí',
        'nav.stack': 'Tech Stack',
        'nav.projects': 'Proyectos',
        'nav.certificates': 'Certificados',
        'nav.contact': 'Contacto',
        'hero.status': 'Disponible para Proyectos \u2022 Nicaragua',
        'hero.btnProjects': 'Ver Proyectos',
        'hero.btnContact': 'Contactar',
        'hero.btnGithub': 'Perfil GitHub',
        'about.tag': '// 01. PERFIL',
        'about.h1.title': 'Arquitectura Backend',
        'about.h1.desc': 'Sistemas escalables en producción con PHP/Laravel, Python/FastAPI, Node.js y APIs REST en C# .NET.',
        'about.h2.title': 'Frontend Reactivo',
        'about.h2.desc': 'SPAs fluidas y modernas con Vue.js, Inertia.js, React, TypeScript, Tailwind CSS y Vite.',
        'about.h3.title': 'DevOps & Automatización',
        'about.h3.desc': 'Contenedores Docker, Nginx, Linux, AWS y pipelines de integración continua con GitHub Actions.',
        'stack.tag': '// 02. ECOSISTEMA',
        'stack.languages': 'Lenguajes de programación',
        'stack.frontend': 'Frontend Development',
        'stack.backend': 'Backend Development',
        'stack.mobile': 'Mobile Development',
        'stack.db': 'Bases de Datos',
        'stack.arch': 'Arquitectura y patrones',
        'stack.security': 'Seguridad y autenticación',
        'stack.tools': 'Herramientas de desarrollo',
        'stack.enterprise': 'Soluciones empresariales',
        'stack.item.responsive': 'Diseño Web Responsivo',
        'stack.item.oop': 'Programación Orientada a Objetos (OOP)',
        'stack.item.di': 'Inyección de Dependencias (DI)',
        'stack.item.clientServer': 'Arquitectura Cliente-Servidor',
        'stack.item.rest': 'Arquitectura REST',
        'stack.item.crud': 'Operaciones CRUD',
        'stack.item.payment': 'Payment Gateway Integration (en planificación)',
        'projects.tag': '// 03. TRABAJO',
        'projects.filterAll': 'Todos',
        'projects.filterMobile': 'Móvil',
        'projects.filterData': 'Data & IA',
        'status.prod': 'Producción',
        'status.active': 'Activo',
        'status.done': 'Completado',
        'projects.p1.desc': 'Sistema integral de gestión de préstamos, pagos, contabilidad y tablas de amortización.',
        'projects.p2.desc': 'Plataforma administrativa de farmacia, punto de venta (POS), control de inventario y facturación.',
        'projects.p3.title': 'LacteosFlores & Auditoría',
        'projects.p3.desc': 'Sistema web empresarial con módulos de auditoría, control operativo y reportes administrativos.',
        'projects.p4.desc': 'Aplicación móvil Android con notificaciones inteligentes en tiempo real, programación y recordatorios.',
        'projects.p5.title': 'Sistema de Tickets',
        'projects.p5.desc': 'Plataforma de soporte técnico con seguimiento de estados, prioridades y flujos de resolución.',
        'projects.p6.desc': 'Control de inventario ferretero, generador de cotizaciones y gestión inteligente de proveedores.',
        'projects.p7.desc': 'Aplicación analítica en la nube para exploración interactiva de datos y visualización de métricas.',
        'projects.p8.desc': 'API REST robusta en C# .NET para gestión comercial, reportes y operaciones de clientes.',
        'projects.p9.desc': 'Sistema web comercial para la gestión de surtidora, control de inventario, ventas y operaciones diarias.',
        'projects.p10.desc': 'Sistema web para Ferretería Hodsong Luna con gestión de inventario, ventas y despliegue contenedorizado en Docker.',
        'projects.p11.desc': 'Plataforma web para Ferretería Lo Que Quieras enfocada en control de productos, facturación y administración.',
        'certs.tag': '// 04. CREDENCIALES',
        'certs.desc': 'Certificaciones técnicas verificadas y reconocimientos obtenidos en plataformas internacionales e instituciones.',
        'certs.filterAll': 'Todos (12)',
        'certs.filterCourses': 'Cursos (2)',
        'certs.filterEvents': 'Institucional (2)',
        'certs.verifiedBadge': 'Credencial Verificada',
        'certs.modalKicker': 'CERTIFICADO DE LOGRO',
        'certs.modalRecipientLabel': 'Otorgado a',
        'certs.modalIssuedBy': 'Emitido por',
        'certs.modalDateLabel': 'Fecha de emisión',
        'certs.modalIdLabel': 'ID de credencial',
        'certs.openOriginal': 'Ver Credencial Original',
        'certs.previewBtn': 'Vista Previa',
        'certs.verifyBtn': 'Verificar',
        'certs.idPrefix': 'ID:',
        'contact.tag': '// 05. CONECTAR',
        'contact.desc': '¿Tienes un proyecto o idea de software? Escríbeme y conversemos sobre la arquitectura ideal.',
        'contact.emailTitle': 'Email Directo',
        'contact.sendEmail': 'Enviar Correo',
        'contact.copy': 'Copiar',
        'contact.copied': 'Copiado',
        'contact.viewRepos': 'Ver Repositorios',
        'contact.connect': 'Conectar',
        'footer.role': 'Ingeniería en Sistemas.',
        'footer.tagline': 'Construido con código limpio y precisión binaria.'
      },
      html: {
        'hero.subtitle': 'Ingeniero en Sistemas enfocado en diseñar arquitecturas backend de alta disponibilidad, interfaces reactivas con <strong>Laravel + Vue.js / Inertia.js</strong> y despliegues automatizados.',
        'about.title': 'Sobre <span>Mí</span>',
        'projects.title': 'Proyectos <span>Destacados</span>',
        'certs.title': 'Certificados &amp; <span>Credenciales</span>',
        'contact.title': 'Trabajemos <span>Juntos</span>'
      }
    },
    en: {
      meta: {
        description: 'Professional portfolio of Jose Torrez — Full-Stack Developer, Systems Engineer, Laravel + Vue.js/Inertia.js Specialist & DevOps Practitioner.',
        navToggleLabel: 'Open menu',
        navLabel: 'Main navigation',
        filterLabel: 'Filter projects'
      },
      typing: [
        'Full-Stack Developer & Systems Engineer',
        'Laravel + Vue.js + Inertia.js Specialist',
        'DevOps & Cloud Infrastructure Practitioner',
        'Building scalable & reliable software solutions'
      ],
      text: {
        'nav.home': 'Home',
        'nav.about': 'About Me',
        'nav.stack': 'Tech Stack',
        'nav.projects': 'Projects',
        'nav.certificates': 'Certificates',
        'nav.contact': 'Contact',
        'hero.status': 'Available for Projects \u2022 Nicaragua',
        'hero.btnProjects': 'View Projects',
        'hero.btnContact': 'Contact',
        'hero.btnGithub': 'GitHub Profile',
        'about.tag': '// 01. PROFILE',
        'about.h1.title': 'Backend Architecture',
        'about.h1.desc': 'Scalable production systems with PHP/Laravel, Python/FastAPI, Node.js, and REST APIs in C# .NET.',
        'about.h2.title': 'Reactive Frontend',
        'about.h2.desc': 'Fluid, modern SPAs built with Vue.js, Inertia.js, React, TypeScript, Tailwind CSS, and Vite.',
        'about.h3.title': 'DevOps & Automation',
        'about.h3.desc': 'Docker containers, Nginx, Linux, AWS, and continuous integration pipelines with GitHub Actions.',
        'stack.tag': '// 02. ECOSYSTEM',
        'stack.languages': 'Programming Languages',
        'stack.frontend': 'Frontend Development',
        'stack.backend': 'Backend Development',
        'stack.mobile': 'Mobile Development',
        'stack.db': 'Databases',
        'stack.arch': 'Architecture & Design Patterns',
        'stack.security': 'Security & Authentication',
        'stack.tools': 'Development Tools',
        'stack.enterprise': 'Enterprise Solutions',
        'stack.item.responsive': 'Responsive Web Design',
        'stack.item.oop': 'Object-Oriented Programming (OOP)',
        'stack.item.di': 'Dependency Injection (DI)',
        'stack.item.clientServer': 'Client-Server Architecture',
        'stack.item.rest': 'REST Architecture',
        'stack.item.crud': 'CRUD Operations',
        'stack.item.payment': 'Payment Gateway Integration (planned)',
        'projects.tag': '// 03. WORK',
        'projects.filterAll': 'All',
        'projects.filterMobile': 'Mobile',
        'projects.filterData': 'Data & AI',
        'status.prod': 'Production',
        'status.active': 'Active',
        'status.done': 'Completed',
        'projects.p1.desc': 'Comprehensive system for loan management, payments, accounting, and amortization schedules.',
        'projects.p2.desc': 'Pharmacy management platform featuring Point of Sale (POS), inventory control, and billing.',
        'projects.p3.title': 'LacteosFlores & Audit',
        'projects.p3.desc': 'Enterprise web system with audit modules, operational control, and administrative reporting.',
        'projects.p4.desc': 'Android mobile app with smart real-time notifications, scheduling, and reminders.',
        'projects.p5.title': 'Ticket System',
        'projects.p5.desc': 'Technical support platform with status tracking, priorities, and resolution workflows.',
        'projects.p6.desc': 'Hardware store inventory control, quote generator, and smart supplier management.',
        'projects.p7.desc': 'Cloud analytics application for interactive data exploration and metrics visualization.',
        'projects.p8.desc': 'Robust REST API in C# .NET for commercial management, reporting, and client operations.',
        'projects.p9.desc': 'Commercial web system for wholesale store management, inventory control, sales, and daily operations.',
        'projects.p10.desc': 'Web system for Ferretería Hodsong Luna featuring inventory management, sales, and containerized Docker deployment.',
        'projects.p11.desc': 'Web platform for Ferretería Lo Que Quieras focused on product control, billing, and store administration.',
        'certs.tag': '// 04. CREDENTIALS',
        'certs.desc': 'Verified technical certifications and recognitions earned from international platforms and institutions.',
        'certs.filterAll': 'All (12)',
        'certs.filterCourses': 'Courses (2)',
        'certs.filterEvents': 'Institutional (2)',
        'certs.verifiedBadge': 'Verified Credential',
        'certs.modalKicker': 'CERTIFICATE OF ACHIEVEMENT',
        'certs.modalRecipientLabel': 'Awarded to',
        'certs.modalIssuedBy': 'Issued by',
        'certs.modalDateLabel': 'Issue Date',
        'certs.modalIdLabel': 'Credential ID',
        'certs.openOriginal': 'View Original Credential',
        'certs.previewBtn': 'Preview',
        'certs.verifyBtn': 'Verify',
        'certs.idPrefix': 'ID:',
        'contact.tag': '// 05. CONNECT',
        'contact.desc': 'Have a project or software idea? Write to me and let\'s discuss the ideal architecture.',
        'contact.emailTitle': 'Direct Email',
        'contact.sendEmail': 'Send Email',
        'contact.copy': 'Copy',
        'contact.copied': 'Copied',
        'contact.viewRepos': 'View Repositories',
        'contact.connect': 'Connect',
        'footer.role': 'Systems Engineering.',
        'footer.tagline': 'Built with clean code & binary precision.'
      },
      html: {
        'hero.subtitle': 'Systems Engineer focused on designing high-availability backend architectures, reactive interfaces with <strong>Laravel + Vue.js / Inertia.js</strong>, and automated deployments.',
        'about.title': 'About <span>Me</span>',
        'projects.title': 'Featured <span>Projects</span>',
        'certs.title': 'Certificates &amp; <span>Credentials</span>',
        'contact.title': 'Let\'s Work <span>Together</span>'
      }
    }
  };

  const detectSystemLanguage = () => {
    const candidates = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || 'en'];

    for (const lang of candidates) {
      const code = String(lang).toLowerCase().split('-')[0];
      if (code === 'es' || code === 'en') return code;
    }
    return 'en';
  };

  let savedLang = null;
  try {
    savedLang = localStorage.getItem('portfolio_lang');
  } catch {
    savedLang = null;
  }
  let currentLang = savedLang === 'es' || savedLang === 'en' ? savedLang : detectSystemLanguage();

  const typingEl = document.getElementById('typingText');
  let pIdx = 0;
  let cIdx = 0;
  let deleting = false;
  let typingTimer = null;

  const tick = () => {
    if (!typingEl) return;
    const phrases = translations[currentLang].typing;
    const current = phrases[pIdx % phrases.length];
    if (!deleting) {
      cIdx++;
      typingEl.textContent = current.slice(0, cIdx);
      if (cIdx === current.length) {
        deleting = true;
        typingTimer = setTimeout(tick, 1800);
        return;
      }
    } else {
      cIdx--;
      typingEl.textContent = current.slice(0, cIdx);
      if (cIdx === 0) {
        deleting = false;
        pIdx = (pIdx + 1) % phrases.length;
      }
    }
    typingTimer = setTimeout(tick, deleting ? 32 : 58);
  };

  const restartTyping = () => {
    if (!typingEl) return;
    if (typingTimer) clearTimeout(typingTimer);
    pIdx = 0;
    cIdx = 0;
    deleting = false;
    typingEl.textContent = '';
    tick();
  };

  // Certificates Data & Interactive Preview
  const certificatesData = [
    {
      title: 'Angular (Intermediate)',
      issuer: 'HackerRank',
      issuerClass: 'issuer-hackerrank',
      issuerIcon: 'fab fa-hackerrank',
      category: 'hackerrank',
      dateEs: 'Dic 2026',
      dateEn: 'Dec 2026',
      credentialId: '72087FFB5A20',
      url: 'https://www.hackerrank.com/certificates/72087ffb5a20',
      previewType: 'iframe',
      previewSrc: 'https://www.hackerrank.com/certificates/iframe/72087ffb5a20'
    },
    {
      title: 'Node.js (Intermediate)',
      issuer: 'HackerRank',
      issuerClass: 'issuer-hackerrank',
      issuerIcon: 'fab fa-hackerrank',
      category: 'hackerrank',
      dateEs: 'Dic 2026',
      dateEn: 'Dec 2026',
      credentialId: 'C6944A00B48B',
      url: 'https://www.hackerrank.com/certificates/c6944a00b48b',
      previewType: 'iframe',
      previewSrc: 'https://www.hackerrank.com/certificates/iframe/c6944a00b48b'
    },
    {
      title: 'Software Engineer',
      issuer: 'HackerRank',
      issuerClass: 'issuer-hackerrank',
      issuerIcon: 'fab fa-hackerrank',
      category: 'hackerrank',
      dateEs: 'Dic 2026',
      dateEn: 'Dec 2026',
      credentialId: '874C71857686',
      url: 'https://www.hackerrank.com/certificates/874c71857686',
      previewType: 'iframe',
      previewSrc: 'https://www.hackerrank.com/certificates/iframe/874c71857686'
    },
    {
      title: 'REST API (Intermediate)',
      issuer: 'HackerRank',
      issuerClass: 'issuer-hackerrank',
      issuerIcon: 'fab fa-hackerrank',
      category: 'hackerrank',
      dateEs: 'Dic 2026',
      dateEn: 'Dec 2026',
      credentialId: 'E0C6C6B52764',
      url: 'https://www.hackerrank.com/certificates/e0c6c6b52764',
      previewType: 'iframe',
      previewSrc: 'https://www.hackerrank.com/certificates/iframe/e0c6c6b52764'
    },
    {
      title: 'Software Engineer Intern',
      issuer: 'HackerRank',
      issuerClass: 'issuer-hackerrank',
      issuerIcon: 'fab fa-hackerrank',
      category: 'hackerrank',
      dateEs: 'Dic 2026',
      dateEn: 'Dec 2026',
      credentialId: 'A0DD985FC331',
      url: 'https://www.hackerrank.com/certificates/a0dd985fc331',
      previewType: 'iframe',
      previewSrc: 'https://www.hackerrank.com/certificates/iframe/a0dd985fc331'
    },
    {
      title: 'C# (Basic)',
      issuer: 'HackerRank',
      issuerClass: 'issuer-hackerrank',
      issuerIcon: 'fab fa-hackerrank',
      category: 'hackerrank',
      dateEs: 'Nov 2026',
      dateEn: 'Nov 2026',
      credentialId: '45A0161D3426',
      url: 'https://www.hackerrank.com/certificates/45a0161d3426',
      previewType: 'iframe',
      previewSrc: 'https://www.hackerrank.com/certificates/iframe/45a0161d3426'
    },
    {
      title: 'SQL (Advanced)',
      issuer: 'HackerRank',
      issuerClass: 'issuer-hackerrank',
      issuerIcon: 'fab fa-hackerrank',
      category: 'hackerrank',
      dateEs: 'Nov 2026',
      dateEn: 'Nov 2026',
      credentialId: '7902D1F3E7C8',
      url: 'https://www.hackerrank.com/certificates/7902d1f3e7c8',
      previewType: 'iframe',
      previewSrc: 'https://www.hackerrank.com/certificates/iframe/7902d1f3e7c8'
    },
    {
      title: 'Problem Solving (Intermediate)',
      issuer: 'HackerRank',
      issuerClass: 'issuer-hackerrank',
      issuerIcon: 'fab fa-hackerrank',
      category: 'hackerrank',
      dateEs: 'Nov 2026',
      dateEn: 'Nov 2026',
      credentialId: 'B9AD74E3436B',
      url: 'https://www.hackerrank.com/certificates/b9ad74e3436b',
      previewType: 'iframe',
      previewSrc: 'https://www.hackerrank.com/certificates/iframe/b9ad74e3436b'
    },
    {
      title: 'Aprende SQL — Curso completo',
      issuer: 'midudev',
      issuerClass: 'issuer-midudev',
      issuerIcon: 'fas fa-database',
      category: 'courses',
      dateEs: 'Ago 2026',
      dateEn: 'Aug 2026',
      credentialId: '961fbba5-4e46-49fa-83bf-8bc1210c09cd',
      url: 'https://certificados.midudev.com/961fbba5-4e46-49fa-83bf-8bc1210c09cd.pdf',
      previewType: 'iframe',
      previewSrc: 'https://certificados.midudev.com/961fbba5-4e46-49fa-83bf-8bc1210c09cd.pdf#view=FitH'
    },
    {
      title: 'Uso y manejo del Sistema de Facturación de Empleadores, Turing | Newton',
      issuer: 'INSS Nicaragua',
      issuerClass: 'issuer-inss',
      issuerIcon: 'fas fa-landmark',
      category: 'events',
      dateEs: 'Abr 2026',
      dateEn: 'Apr 2026',
      credentialId: 'DGFC20260430839',
      url: 'https://www.linkedin.com/in/darwin-torrez-8b46a9382/details/certifications/',
      previewType: 'img',
      previewSrc: 'assets/certs/inss.jpg'
    },
    {
      title: 'Rally Latinoamericano de Innovación – Edición 2025',
      issuer: 'Rally Latinoamericano de Innovación',
      issuerClass: 'issuer-rally',
      issuerIcon: 'fas fa-award',
      category: 'events',
      dateEs: 'Oct 2025',
      dateEn: 'Oct 2025',
      credentialId: null,
      url: 'https://www.linkedin.com/in/darwin-torrez-8b46a9382/details/certifications/',
      previewType: 'img',
      previewSrc: 'assets/certs/rally-2025.jpg'
    },
    {
      title: 'Inmersion IA + Google Gemini',
      issuer: 'Alura',
      issuerClass: 'issuer-alura',
      issuerIcon: 'fas fa-brain',
      category: 'courses',
      dateEs: 'Sep 2025',
      dateEn: 'Sep 2025',
      credentialId: '134b5421-044c-4d0e-86b3-234763c23fc8',
      url: 'https://credsverse.com/credentials/134b5421-044c-4d0e-86b3-234763c23fc8',
      previewType: 'img',
      previewSrc: 'assets/certs/alura-gemini.png'
    }
  ];

  const certsGrid = document.getElementById('certificatesGrid');
  const certFilterBtns = document.querySelectorAll('.cert-filter-btn');
  const certModal = document.getElementById('certModal');
  const certModalBackdrop = document.getElementById('certModalBackdrop');
  const certModalClose = document.getElementById('certModalClose');
  const certModalBadge = document.getElementById('certModalBadge');
  const certModalTitle = document.getElementById('certModalTitle');
  const certSheetTitle = document.getElementById('certSheetTitle');
  const certRealViewer = document.getElementById('certRealViewer');
  const certRealImg = document.getElementById('certRealImg');
  const certRealPdf = document.getElementById('certRealPdf');
  const certPreviewSheet = document.getElementById('certPreviewSheet');
  const certModalIssuer = document.getElementById('certModalIssuer');
  const certModalDate = document.getElementById('certModalDate');
  const certModalIdWrap = document.getElementById('certModalIdWrap');
  const certModalId = document.getElementById('certModalId');
  const certModalCounter = document.getElementById('certModalCounter');
  const certModalExternalLink = document.getElementById('certModalExternalLink');
  const certPrevBtn = document.getElementById('certPrevBtn');
  const certNextBtn = document.getElementById('certNextBtn');

  let activeCertFilter = 'all';
  let activeCertIndex = 0;

  const showFallbackSheet = () => {
    if (certRealViewer) certRealViewer.hidden = true;
    if (certPreviewSheet) certPreviewSheet.hidden = false;
  };

  if (certRealImg) {
    certRealImg.addEventListener('error', showFallbackSheet);
  }

  const renderCertModalContent = (index) => {
    const cert = certificatesData[index];
    if (!cert || !certModal) return;
    activeCertIndex = index;

    if (certModalBadge) {
      certModalBadge.className = `cert-issuer-pill ${cert.issuerClass}`;
      certModalBadge.innerHTML = `<i class="${cert.issuerIcon}"></i> <span>${cert.issuer}</span>`;
    }
    if (certModalTitle) certModalTitle.textContent = cert.title;
    if (certSheetTitle) certSheetTitle.textContent = cert.title;
    if (certModalIssuer) certModalIssuer.textContent = cert.issuer;
    if (certModalDate) certModalDate.textContent = currentLang === 'es' ? cert.dateEs : cert.dateEn;
    if (certModalIdWrap && certModalId) {
      if (cert.credentialId) {
        certModalIdWrap.style.display = 'flex';
        certModalId.textContent = cert.credentialId;
      } else {
        certModalIdWrap.style.display = 'none';
      }
    }
    if (certModalCounter) {
      certModalCounter.textContent = `${index + 1} / ${certificatesData.length}`;
    }
    if (certModalExternalLink) {
      certModalExternalLink.href = cert.url;
    }

    if (certRealViewer && certRealImg && certRealPdf && certPreviewSheet) {
      if (cert.previewType === 'img' && cert.previewSrc) {
        certPreviewSheet.hidden = true;
        certRealViewer.hidden = false;
        certRealPdf.hidden = true;
        certRealPdf.src = 'about:blank';
        certRealImg.hidden = false;
        certRealImg.alt = cert.title;
        certRealImg.src = cert.previewSrc;
      } else if (cert.previewType === 'iframe' && cert.previewSrc) {
        certPreviewSheet.hidden = true;
        certRealViewer.hidden = false;
        certRealImg.hidden = true;
        certRealImg.removeAttribute('src');
        certRealPdf.hidden = false;
        certRealPdf.src = cert.previewSrc;
      } else {
        showFallbackSheet();
      }
    }
  };

  const openCertModal = (index) => {
    if (!certModal) return;
    renderCertModalContent(index);
    certModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeCertModal = () => {
    if (!certModal || certModal.hidden) return;
    certModal.hidden = true;
    document.body.style.overflow = '';
    if (certRealPdf) certRealPdf.src = 'about:blank';
  };

  const renderCertificates = () => {
    if (!certsGrid) return;
    const dict = translations[currentLang].text;
    certsGrid.innerHTML = certificatesData.map((cert, idx) => {
      const dateLabel = currentLang === 'es' ? cert.dateEs : cert.dateEn;
      const hiddenClass = activeCertFilter === 'all' || cert.category === activeCertFilter ? '' : ' hidden';
      const idHtml = cert.credentialId
        ? `<div class="cert-cred-id" title="${cert.credentialId}">${dict['certs.idPrefix']} ${cert.credentialId}</div>`
        : '';

      return `
        <article class="cert-card${hiddenClass}" data-cert-category="${cert.category}">
          <div class="cert-card-top">
            <span class="cert-issuer-pill ${cert.issuerClass}">
              <i class="${cert.issuerIcon}"></i> ${cert.issuer}
            </span>
            <span class="cert-date">${dateLabel}</span>
          </div>
          <h3 class="cert-title">${cert.title}</h3>
          <p class="cert-org">${cert.issuer}</p>
          ${idHtml}
          <div class="cert-actions">
            <button type="button" class="btn btn-primary btn-sm cert-preview-btn" data-cert-index="${idx}">
              <i class="fas fa-eye"></i> ${dict['certs.previewBtn']}
            </button>
            <a href="${cert.url}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
              <i class="fas fa-external-link-alt"></i> ${dict['certs.verifyBtn']}
            </a>
          </div>
        </article>
      `;
    }).join('');

    certsGrid.querySelectorAll('.cert-preview-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openCertModal(Number(btn.dataset.certIndex));
      });
    });
  };

  certFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      certFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCertFilter = btn.dataset.certFilter || 'all';
      renderCertificates();
    });
  });

  if (certModalClose) certModalClose.addEventListener('click', closeCertModal);
  if (certModalBackdrop) certModalBackdrop.addEventListener('click', closeCertModal);
  if (certPrevBtn) {
    certPrevBtn.addEventListener('click', () => {
      const prev = (activeCertIndex - 1 + certificatesData.length) % certificatesData.length;
      renderCertModalContent(prev);
    });
  }
  if (certNextBtn) {
    certNextBtn.addEventListener('click', () => {
      const next = (activeCertIndex + 1) % certificatesData.length;
      renderCertModalContent(next);
    });
  }
  document.addEventListener('keydown', (e) => {
    if (!certModal || certModal.hidden) return;
    if (e.key === 'Escape') closeCertModal();
    if (e.key === 'ArrowLeft') {
      const prev = (activeCertIndex - 1 + certificatesData.length) % certificatesData.length;
      renderCertModalContent(prev);
    }
    if (e.key === 'ArrowRight') {
      const next = (activeCertIndex + 1) % certificatesData.length;
      renderCertModalContent(next);
    }
  });

  const langBtns = document.querySelectorAll('.lang-btn');
  const applyLanguage = (lang) => {
    currentLang = translations[lang] ? lang : 'en';
    const dict = translations[currentLang];

    document.documentElement.lang = currentLang;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.meta.description);

    const navToggleEl = document.getElementById('navToggle');
    if (navToggleEl) navToggleEl.setAttribute('aria-label', dict.meta.navToggleLabel);

    const navLinksEl = document.getElementById('navLinks');
    if (navLinksEl) navLinksEl.setAttribute('aria-label', dict.meta.navLabel);

    const filterBarEl = document.querySelector('.filter-bar');
    if (filterBarEl) filterBarEl.setAttribute('aria-label', dict.meta.filterLabel);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict.text[key] !== undefined) {
        el.textContent = dict.text[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict.html[key] !== undefined) {
        el.innerHTML = dict.html[key];
      }
    });

    langBtns.forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    renderCertificates();
    if (certModal && !certModal.hidden) {
      renderCertModalContent(activeCertIndex);
    }
    restartTyping();
  };

  langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.dataset.lang;
      if (nextLang === currentLang) return;
      try {
        localStorage.setItem('portfolio_lang', nextLang);
      } catch {
        // Ignore storage errors in restricted environments
      }
      applyLanguage(nextLang);
    });
  });

  applyLanguage(currentLang);

  // 3. Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 4. Project Category Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // 5. Copy Email Button
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        const label = copyBtn.querySelector('[data-i18n="contact.copy"]');
        const icon = copyBtn.querySelector('i');
        if (icon) icon.className = 'fas fa-check';
        if (label) label.textContent = translations[currentLang].text['contact.copied'];
        setTimeout(() => {
          if (icon) icon.className = 'fas fa-copy';
          if (label) label.textContent = translations[currentLang].text['contact.copy'];
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // 6. Dynamic Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
