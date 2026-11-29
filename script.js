document.addEventListener('DOMContentLoaded', () => {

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


  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hidden');
      setTimeout(triggerDroplets, 220);
    }, 1300);
  } else {
    triggerDroplets();

  }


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




  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => navLinks.classList.remove('open'));
    });
  }

  const languages = ['fr', 'en', 'de'];
  let langIndex = 0;
  let currentLang = 'fr';
  document.documentElement.lang = 'fr';

 
  const langToggle = document.getElementById('langToggle');
 
  if (langToggle) {
    langToggle.textContent = 'FR';
    langToggle.addEventListener('click', () => {
      langIndex = (langIndex + 1) % languages.length;
      currentLang = languages[langIndex];
      langToggle.textContent = currentLang.toUpperCase();
      document.documentElement.lang = currentLang;
      document.querySelectorAll('[data-fr][data-en][data-de]').forEach((el) => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
      });
    });
  }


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

  const feedbacks = [
    {
      name: 'Sarah Mbarga',
      role: 'Product Coordinator',
      photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&q=80',
      rating: 4.0,
      stars: '★★★★☆',
      text: 'Très solide sur l’API Python et le Front-End ; la partie Docker a pris un peu plus de temps au début, mais le livrable final était propre et stable.'
    },
    {
      name: 'Juste Ndiaye',
      role: 'Entrepreneur',
      photo: 'https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?auto=format&fit=crop&w=160&q=80',
      rating: 5.0,
      stars: '★★★★★',
      text: 'Clean REST architecture and fast delivery on our web dashboard. Communication stayed clear from wireframe to launch.'
    },
    {
      name: 'Claire Ondoa',
      role: 'Gérante Boutique',
      photo: 'https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=160&q=80',
      rating: 4.5,
      stars: '★★★★½',
      text: 'Logo et flyers livrés avec un vrai sens du détail. Une petite retouche sur les formats réseaux sociaux, puis un rendu final très pro.'
    },
    {
      name: 'Brice Fotso',
      role: 'Développeur Indépendant',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&q=80',
      rating: 3.5,
      stars: '★★★½☆',
      text: 'Good command of React and database modeling. DevOps configuration needed a bit of back-and-forth, yet he stayed proactive until everything ran smoothly.'
    },
    {
      name: 'Amina Koné',
      role: 'Assistante Administrative',
      photo: 'https://images.unsplash.com/photo-1523824921871-d6f1a15151f5?auto=format&fit=crop&w=160&q=80',
      rating: 3.0,
      stars: '★★★☆☆',
      text: 'Installation propre de Windows 11, Debian, Word, Excel et PowerPoint sur nos postes, avec un petit dépannage électrique rapide en bonus.'
    },
    {
      name: 'Kevin Tchoumi',
      role: 'Utilisateur Testeur',
      photo: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?auto=format&fit=crop&w=160&q=80',
      rating: 2.5,
      stars: '★★½☆☆',
      text: 'Intuitive interface on desktop; mobile loading had minor delays at launch, quickly improved in the following patch.'
    }
  ];

  const deckEl = document.getElementById('feedbackDeck');
  const deckCounter = document.getElementById('deckCounter');
  const deckPrev = document.getElementById('deckPrev');
  const deckNext = document.getElementById('deckNext');
  let deckIndex = 0;

  const renderDeck = () => {
    if (!deckEl) return;
    deckEl.innerHTML = '';
    const total = feedbacks.length;

    feedbacks.forEach((item, idx) => {
      const offset = (idx - deckIndex + total) % total;
      const pos = offset < 3 ? String(offset) : 'hidden';
      const card = document.createElement('article');
      card.className = 'deck-card';
      card.setAttribute('data-pos', pos);
      card.innerHTML = `
        <div class="deck-card-head">
          <img class="deck-photo" src="${item.photo}" alt="${item.name}" loading="lazy" />
          <div class="deck-author">
            <strong>${item.name}</strong>
            <span>${item.role}</span>
          </div>
        </div>
        <p class="deck-quote">« ${item.text} »</p>
        <div class="deck-card-foot">
          <span class="deck-stars">${item.stars}</span>
          <span class="deck-score">${item.rating.toFixed(1)} / 5</span>
        </div>
      `;
      deckEl.appendChild(card);
    });

    if (deckCounter) {
      deckCounter.textContent = `${deckIndex + 1} / ${total}`;
    }
  };

  const nextCard = () => {
    deckIndex = (deckIndex + 1) % feedbacks.length;
    renderDeck();
  };

  const prevCard = () => {
    deckIndex = (deckIndex - 1 + feedbacks.length) % feedbacks.length;
    renderDeck();
  };

  if (deckEl) {
    renderDeck();
    deckEl.addEventListener('click', nextCard);

    let touchStartX = 0;
    deckEl.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    deckEl.addEventListener('touchend', (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 40) {
        if (diff < 0) nextCard();
        else prevCard();
      }
    }, { passive: true });
  }
  if (deckNext) deckNext.addEventListener('click', nextCard);
  if (deckPrev) deckPrev.addEventListener('click', prevCard);

  let selectedRating = 4;
  const starButtons = document.querySelectorAll('#starPicker .star-btn');
  const starValLabel = document.getElementById('starValLabel');

  starButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedRating = Number(btn.dataset.val);
      starButtons.forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.val) <= selectedRating);
      });
      if (starValLabel) starValLabel.textContent = `${selectedRating.toFixed(1)} / 5`;
    });
  });

  const feedbackForm = document.getElementById('feedbackForm');
  const fbStatus = document.getElementById('fbStatus');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('fbName');
      const msgInput = document.getElementById('fbMsg');
      const name = nameInput.value.trim();
      const text = msgInput.value.trim();
      if (!name || !text) return;

      const stars = '★'.repeat(selectedRating) + '☆'.repeat(5 - selectedRating);
      feedbacks.unshift({
        name,
        role: currentLang === 'fr' ? 'Visiteur' : currentLang === 'de' ? 'Besucher' : 'Visitor',
        photo: 'https://images.unsplash.com/photo-1539701938214-0d9736e1c16b?auto=format&fit=crop&w=160&q=80',
        rating: selectedRating,
        stars,
        text
      });
      deckIndex = 0;
      renderDeck();

      const waText = encodeURIComponent(`Nouvel avis portfolio (${selectedRating}/5) de ${name} : ${text}`);
      window.open(`https://wa.me/237690415469?text=${waText}`, '_blank', 'noopener');

      feedbackForm.reset();
      if (fbStatus) {
        fbStatus.textContent =
          currentLang === 'fr'
            ? 'Merci ! Votre avis a été ajouté au paquet de cartes.'
            : currentLang === 'de'
              ? 'Danke! Ihr Feedback wurde zum Kartenstapel hinzugefügt.'
              : 'Thank you! Your feedback has been added to the deck.';
      }
    });
  }

  ['projectsMarquee', 'studioMarquee', 'certMarquee'].forEach((id) => {
    const track = document.getElementById(id);
    if (track) track.innerHTML += track.innerHTML;
  });
  document.querySelectorAll('.stack-marquee-track').forEach((track) => {
    track.innerHTML += track.innerHTML;
  });


  const caseData = {
    globetrotter: {
      tag: {
        fr: 'MICROSERVICES & ARCHITECTURE DISTRIBUÉE',
        en: 'MICROSERVICES & DISTRIBUTED ARCHITECTURE',
        de: 'MICROSERVICES & VERTEILTE ARCHITEKTUR'
      },
      title: 'GlobeTrotter Microservice',
      img: 'assets/projets/1-globetrotter.png',
      desc: {
        fr: 'Système distribué de recommandation de voyage initialement conçu comme un monolithe puis refactorisé en une architecture microservices évolutive.',
        en: 'Distributed travel recommendation system originally built as a monolith and refactored into a scalable microservices architecture.',
        de: 'Verteiltes Reiseempfehlungssystem, ursprünglich als Monolith entwickelt und in eine skalierbare Microservices-Architektur umgebaut.'
      },
      arch: {
        fr: 'Découpage métier par services indépendants, communication inter-services, conteneurisation Docker et orchestration des APIs.',
        en: 'Domain-driven service decomposition, inter-service communication, Docker containerization, and API orchestration.',
        de: 'Domänengesteuerte Dienstaufteilung, Inter-Service-Kommunikation, Docker-Containerisierung und API-Orchestrierung.'
      },
      stack: ['Microservices', 'Python', 'Docker', 'REST API', 'Git'],
      github: 'https://github.com/Enrickminko/globetrotter-microservice'
    },
    schoolink: {
      tag: {
        fr: 'APPLICATION MOBILE FLUTTER',
        en: 'FLUTTER MOBILE APPLICATION',
        de: 'FLUTTER-MOBILANWENDUNG'
      },
      title: 'Schoolink',
      img: 'assets/projets/2-schoolink.png',
      desc: {
        fr: 'Application mobile centralisant les informations clés des universités locales : filières, frais de scolarité, critères d’admission et localisation.',
        en: 'Mobile application centralizing key information about local universities: programs, tuition fees, admission criteria, and location.',
        de: 'Mobile Anwendung zur Bündelung wichtiger Hochschuldaten: Studiengänge, Gebühren, Zulassungskriterien und Standorte.'
      },
      arch: {
        fr: 'Architecture mobile multiplateforme fluide en Flutter/Dart avec recherche filtrée instantanée et interface pensée pour les étudiants.',
        en: 'Cross-platform Flutter/Dart mobile architecture with instant filtered search and a student-focused UI.',
        de: 'Plattformübergreifende Flutter/Dart-Architektur mit sofortiger Filter-Suche und studierendenfreundlicher Oberfläche.'
      },
      stack: ['Flutter', 'Dart', 'UI/UX Mobile', 'REST API'],
      github: 'https://github.com/Enrickminko'
    },
    thesispulse: {
      tag: {
        fr: 'PLATEFORME INTELLIGENTE PFE',
        en: 'INTELLIGENT THESIS PLATFORM',
        de: 'INTELLIGENTE ABSCHLUSSARBEIT-PLATTFORM'
      },
      title: 'ThesisPulse',
      img: 'assets/projets/3-thesispulse.png',
      desc: {
        fr: 'Plateforme intelligente dédiée à la gestion, au suivi et à l’analyse automatisée des Projets de Fin d’Études (PFE) pour étudiants et encadreurs.',
        en: 'Intelligent platform dedicated to managing, tracking, and automating Final Year Projects (PFE) for students and supervisors.',
        de: 'Intelligente Plattform für Verwaltung, Verfolgung und automatisierte Analyse von Abschlussarbeiten für Studierende und Betreuer.'
      },
      arch: {
        fr: 'Backend Python (FastAPI/Django) couplé à un module d’analyse automatisée, base PostgreSQL et interface réactive.',
        en: 'Python Backend (FastAPI/Django) coupled with an automated analysis module, PostgreSQL database, and reactive interface.',
        de: 'Python-Backend (FastAPI/Django) kombiniert mit Analysemodul, PostgreSQL-Datenbank und reaktiver Oberfläche.'
      },
      stack: ['Python', 'Django / FastAPI', 'React', 'PostgreSQL'],
      github: 'https://github.com/Enrickminko'
    },
    lgdb: {
      tag: {
        fr: 'APPLICATION DE GESTION MÉTIER',
        en: 'BUSINESS MANAGEMENT APP',
        de: 'GESCHÄFTSVERWALTUNGS-APP'
      },
      title: 'LGDB — Gestion Dépôt de Boissons',
      img: 'assets/projets/4-lgdb.png',
      desc: {
        fr: 'Solution logicielle complète pour piloter un dépôt de boissons : gestion des entrées/sorties de stock, ventes quotidiennes, facturation et suivi de rentabilité.',
        en: 'Complete software solution to run a beverage depot: inventory inflows/outflows, daily sales, billing, and profitability tracking.',
        de: 'Komplettlösung zur Steuerung eines Getränkelagers: Warenein- und -ausgänge, Tagesverkäufe, Abrechnung und Rentabilität.'
      },
      arch: {
        fr: 'Modélisation relationnelle stricte des flux de stocks, tableau de bord analytique temps réel et ergonomie rapide au comptoir.',
        en: 'Strict relational modeling of stock flows, real-time analytics dashboard, and fast counter ergonomics.',
        de: 'Relationale Modellierung der Warenflüsse, Echtzeit-Analyse-Dashboard und schnelle Bedienung am Verkaufspunkt.'
      },
      stack: ['Web App', 'JavaScript', 'PostgreSQL', 'Dashboard UI'],
      github: 'https://github.com/Enrickminko'
    },
    eventbook: {
      tag: {
        fr: 'PLATEFORME WEB ÉVÉNEMENTIELLE',
        en: 'EVENT WEB PLATFORM',
        de: 'EVENT-WEBPLATTFORM'
      },
      title: 'Eventbook',
      img: 'assets/projets/5-eventbook.png',
      desc: {
        fr: 'Application web permettant de créer, publier, planifier et gérer des événements ainsi que les inscriptions des participants.',
        en: 'Web application for creating, publishing, scheduling, and managing events along with attendee registrations.',
        de: 'Webanwendung zum Erstellen, Veröffentlichen, Planen und Verwalten von Veranstaltungen samt Teilnehmeranmeldungen.'
      },
      arch: {
        fr: 'Architecture web MVC en PHP avec gestion sécurisée des utilisateurs, base de données relationnelle et interface responsive.',
        en: 'MVC web architecture in PHP with secure user management, relational database, and responsive interface.',
        de: 'MVC-Webarchitektur in PHP mit sicherer Benutzerverwaltung, relationaler Datenbank und responsivem Design.'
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