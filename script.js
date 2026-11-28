document.addEventListener('DOMContentLoaded', () => {
  /* 1. Découpage en lettres gouttelettes + déclenchement après le preloader */
  const dropletTitle = document.getElementById('dropletTitle');
  if (dropletTitle) {
    let delay = 0.05;
    dropletTitle.querySelectorAll('.name-line').forEach((line) => {
      const text = line.textContent;
      line.textContent = '';
      [...text].forEach((ch) => {
        const span = document.createElement('span');
        span.className = 'droplet-char';
        span.textContent = ch === ' ' ? '\u00A0' : ch;
        span.style.animationDelay = `${delay}s`;
        delay += 0.045;
        line.appendChild(span);
      });
    });
  }

  const triggerDroplets = () => {
    if (dropletTitle) dropletTitle.classList.add('animate');
  };

  /* 2. Preloader cinétique */
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloaderBar');
  const pct = document.getElementById('preloaderPercent');
  if (preloader && bar && pct) {
    let progress = 0;
    const loaderInterval = setInterval(() => {
      progress += Math.floor(Math.random() * 18) + 8;
      if (progress >= 100) {
        progress = 100;
        clearInterval(loaderInterval);
        setTimeout(() => {
          preloader.classList.add('hidden');
          setTimeout(triggerDroplets, 200);
        }, 240);
      }
      bar.style.width = `${progress}%`;
      pct.textContent = `${progress}%`;
    }, 65);
  } else {
    triggerDroplets();
  }

  /* 3. Curseur personnalisé */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (dot && ring && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
    });
  }

  
  /* 4. Menu Mobile */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  /* 5. Sélecteur Bilingue (Anglais par défaut -> Switch FR) */
  const langToggle = document.getElementById('langToggle');
  let currentLang = 'en';
  document.documentElement.lang = 'en';

  if (langToggle) {
    langToggle.textContent = 'FR';
    langToggle.addEventListener('click', () => {
      currentLang = currentLang === 'en' ? 'fr' : 'en';
      langToggle.textContent = currentLang === 'en' ? 'FR' : 'EN';
      document.documentElement.lang = currentLang;
      document.querySelectorAll('[data-en][data-fr]').forEach((el) => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
      });
    });
  }

  /* 6. Révélation au scroll + Barres de compétences + Compteurs */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
 
      entry.target.classList.add('visible');


      if (entry.target.id === 'skillsPanel') {
        entry.target.querySelectorAll('.skill-fill').forEach((fill) => {
          fill.style.width = `${fill.dataset.width}%`;
        });

 
      }


      entry.target.querySelectorAll('.counter').forEach((counter) => {
        if (counter.dataset.done) return;
        counter.dataset.done = 'true';
        const target = +counter.dataset.target;
        let count = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(() => {
          count += step;
          if (count >= target) {
            counter.textContent = target;
            clearInterval(timer);
          } else {
            counter.textContent = count;
          }
        }, 30);
      });
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  /* 7. Duplication fluide des rubans infinis */
  ['projectsMarquee', 'studioMarquee', 'certMarquee'].forEach((id) => {
    const track = document.getElementById(id);
    if (track) track.innerHTML += track.innerHTML;
  });
  document.querySelectorAll('.stack-marquee-track').forEach((track) => {
    track.innerHTML += track.innerHTML;
  });

  /* 8. Modale Études de Cas */
  const caseData = {
    globetrotter: {
      tag: { en: 'MICROSERVICES & DISTRIBUTED ARCHITECTURE', fr: 'MICROSERVICES & ARCHITECTURE DISTRIBUÉE' },
      title: 'GlobeTrotter Microservice',
      img: 'assets/projets/1-globetrotter.png',
      desc: {
        en: 'Distributed travel recommendation system originally built as a monolith and refactored into a scalable microservices architecture.',
        fr: 'Système distribué de recommandation de voyage initialement conçu comme un monolithe puis refactorisé en une architecture microservices évolutive.'
      },
      arch: {
        en: 'Domain-driven service decomposition, inter-service communication, Docker containerization, and API orchestration.',
        fr: 'Découpage métier par services indépendants, communication inter-services, conteneurisation Docker et orchestration des APIs.'
      },
      stack: ['Microservices', 'Python', 'Docker', 'REST API', 'Git'],
      github: 'https://github.com/Enrickminko/globetrotter-microservice'
    },
    schoolink: {
      tag: { en: 'FLUTTER MOBILE APPLICATION', fr: 'APPLICATION MOBILE FLUTTER' },
      title: 'Schoolink',
      img: 'assets/projets/2-schoolink.png',
      desc: {
        en: 'Mobile application centralizing key information about local universities: programs, tuition fees, admission criteria, and location.',
        fr: 'Application mobile centralisant les informations clés des universités locales : filières, frais de scolarité, critères d’admission et localisation.'
      },
      arch: {
        en: 'Cross-platform Flutter/Dart mobile architecture with instant filtered search and a student-focused UI.',
        fr: 'Architecture mobile multiplateforme fluide en Flutter/Dart avec recherche filtrée instantanée et interface pensée pour les étudiants.'
      },
      stack: ['Flutter', 'Dart', 'UI/UX Mobile', 'REST API'],
      github: 'https://github.com/Enrickminko'
    },
    thesispulse: {
      tag: { en: 'INTELLIGENT THESIS PLATFORM', fr: 'PLATEFORME INTELLIGENTE PFE' },
      title: 'ThesisPulse',
      img: 'assets/projets/3-thesispulse.png',
      desc: {
        en: 'Intelligent platform dedicated to managing, tracking, and automating Final Year Projects (PFE) for students and supervisors.',
        fr: 'Plateforme intelligente dédiée à la gestion, au suivi et à l’analyse automatisée des Projets de Fin d’Études (PFE) pour étudiants et encadreurs.'
      },
      arch: {
        en: 'Python Backend (FastAPI/Django) coupled with an automated analysis module, PostgreSQL database, and reactive interface.',
        fr: 'Backend Python (FastAPI/Django) couplé à un module d’analyse automatisée, base PostgreSQL et interface réactive.'
      },
      stack: ['Python', 'Django / FastAPI', 'React', 'PostgreSQL'],
      github: 'https://github.com/Enrickminko'
    },
    lgdb: {
      tag: { en: 'BUSINESS MANAGEMENT APP', fr: 'APPLICATION DE GESTION MÉTIER' },
      title: 'LGDB — Beverage Depot Management',
      img: 'assets/projets/4-lgdb.png',
      desc: {
        en: 'Complete software solution to run a beverage depot: inventory inflows/outflows, daily sales, billing, and profitability tracking.',
        fr: 'Solution logicielle complète pour piloter un dépôt de boissons : gestion des entrées/sorties de stock, ventes quotidiennes, facturation et suivi de rentabilité.'
      },
      arch: {
        en: 'Strict relational modeling of stock flows, real-time analytics dashboard, and fast counter ergonomics.',
        fr: 'Modélisation relationnelle stricte des flux de stocks, tableau de bord analytique temps réel et ergonomie rapide au comptoir.'
      },
      stack: ['Web App', 'JavaScript', 'PostgreSQL', 'Dashboard UI'],
      github: 'https://github.com/Enrickminko'
    },
    eventbook: {
      tag: { en: 'EVENT WEB PLATFORM', fr: 'PLATEFORME WEB ÉVÉNEMENTIELLE' },
      title: 'Eventbook',
      img: 'assets/projets/5-eventbook.png',
      desc: {
        en: 'Web application for creating, publishing, scheduling, and managing events along with attendee registrations.',
        fr: 'Application web permettant de créer, publier, planifier et gérer des événements ainsi que les inscriptions des participants.'
      },
      arch: {
        en: 'MVC web architecture in PHP with secure user management, relational database, and responsive interface.',
        fr: 'Architecture web MVC en PHP avec gestion sécurisée des utilisateurs, base de données relationnelle et interface responsive.'
      },
      stack: ['PHP', 'HTML5 / CSS3', 'JavaScript', 'MySQL'],
      github: 'https://github.com/Enrickminko/eventbook'
    }
  };

  const modal = document.getElementById('caseModal');
  const modalImg = document.getElementById('modalImg');
  const modalTag = document.getElementById('modalTag');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalArch = document.getElementById('modalArch');
  const modalStack = document.getElementById('modalStack');
  const modalGithub = document.getElementById('modalGithub');

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-case-btn');
    if (!btn || !modal) return;
    const data = caseData[btn.dataset.project];
    if (!data) return;

    modalImg.src = data.img;
    modalTag.textContent = data.tag[currentLang];
    modalTitle.textContent = data.title;
    modalDesc.textContent = data.desc[currentLang];
    modalArch.textContent = data.arch[currentLang];
    modalGithub.href = data.github;
    modalStack.innerHTML = data.stack.map((s) => `<span>${s}</span>`).join('');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });

  if (modal) {
    const closeModal = () => {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
    };
    const modalClose = document.getElementById('modalClose');
    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
  }

  /* 9. Filtres Logos & Flyers */
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('#studioMarquee .studio-card').forEach((card) => {
        card.classList.toggle('hidden', filter !== 'all' && card.dataset.cat !== filter);
      });
 
    });
 
  });
});