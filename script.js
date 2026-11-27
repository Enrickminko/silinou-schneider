document.addEventListener('DOMContentLoaded', () => {
  /* 1. Preloader cinétique */
  const preloader = document.getElementById('preloader');
  const bar = document.getElementById('preloaderBar');
  const pct = document.getElementById('preloaderPercent');
  let progress = 0;
  const loaderInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 18) + 8;
    if (progress >= 100) {
      progress = 100;
      clearInterval(loaderInterval);
      setTimeout(() => preloader.classList.add('hidden'), 260);
    }
    bar.style.width = `${progress}%`;
    pct.textContent = `${progress}%`;
  }, 70);

  /* 2. Curseur personnalisé */
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
    });
  }

  /* 3. Menu Mobile */
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* 4. Sélecteur Bilingue FR / EN */
  const langToggle = document.getElementById('langToggle');
  let currentLang = 'fr';
  langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'fr' ? 'en' : 'fr';
    langToggle.textContent = currentLang === 'fr' ? 'EN' : 'FR';
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-fr][data-en]').forEach((el) => {
      el.textContent = el.getAttribute(`data-${currentLang}`);
    });
  });

  /* 5. Révélation au scroll + Barres de compétences + Compteurs */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');

      // Animer les barres de compétences
      if (entry.target.id === 'skillsPanel') {
        entry.target.querySelectorAll('.skill-fill').forEach((fill) => {
          fill.style.width = `${fill.dataset.width}%`;
        });
      }

      // Animer les compteurs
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

  /* 6. Contrôles du Carrousel Horizontal des Projets */
  const track = document.getElementById('projectsTrack');
  document.getElementById('projNext').addEventListener('click', () => {
    track.scrollBy({ left: 480, behavior: 'smooth' });
  });
  document.getElementById('projPrev').addEventListener('click', () => {
    track.scrollBy({ left: -480, behavior: 'smooth' });
  });

  /* 7. Modale Études de Cas (Captures .png + Détails) */
  const caseData = {
    globetrotter: {
      tag: '01 / MICROSERVICES & ARCHITECTURE DISTRIBUÉE',
      title: 'GlobeTrotter Microservice',
      img: 'assets/projets/1-globetrotter.png',
      desc: 'Système distribué de recommandation de voyage initialement conçu comme un monolithe puis refactorisé en une architecture microservices résiliente et scalable.',
      arch: 'Découpage métier par services indépendants, communication inter-services, conteneurisation Docker et orchestration des APIs.',
      stack: ['Microservices', 'Python', 'Docker', 'REST API', 'Git'],
      github: 'https://github.com/Enrickminko/globetrotter-microservice'
    },
    schoolink: {
      tag: '02 / APPLICATION MOBILE FLUTTER',
      title: 'Schoolink',
      img: 'assets/projets/2-schoolink.png',
      desc: 'Application mobile centralisant les informations clés des universités locales : filières, frais de scolarité, critères d’admission et localisation.',
      arch: 'Architecture mobile multiplateforme fluide en Flutter/Dart avec recherche filtrée instantanée et interface pensée pour les étudiants.',
      stack: ['Flutter', 'Dart', 'UI/UX Mobile', 'REST API'],
      github: 'https://github.com/Enrickminko'
    },
    thesispulse: {
      tag: '03 / PLATEFORME INTELLIGENTE PFE',
      title: 'ThesisPulse',
      img: 'assets/projets/3-thesispulse.png',
      desc: 'Plateforme intelligente dédiée à la gestion, au suivi et à l’analyse automatisée des Projets de Fin d’Études (PFE) pour étudiants et encadreurs.',
      arch: 'Backend Python (FastAPI/Django) couplé à un module d’analyse automatisée, base PostgreSQL et interface réactive.',
      stack: ['Python', 'Django / FastAPI', 'React', 'PostgreSQL'],
      github: 'https://github.com/Enrickminko'
    },
    lgdb: {
      tag: '04 / APPLICATION DE GESTION MÉTIER',
      title: 'LGDB — Gestion Dépôt de Boissons',
      img: 'assets/projets/4-lgdb.png',
      desc: 'Solution logicielle complète pour piloter un dépôt de boissons : gestion des entrées/sorties de stock, ventes quotidiennes, facturation et suivi de rentabilité.',
      arch: 'Modélisation relationnelle stricte des flux de stocks, tableau de bord analytique temps réel et ergonomie rapide au comptoir.',
      stack: ['Full-Stack Web', 'JavaScript', 'PostgreSQL', 'Dashboard UI'],
      github: 'https://github.com/Enrickminko'
    },
    eventbook: {
      tag: '05 / PLATEFORME WEB ÉVÉNEMENTIELLE',
      title: 'Eventbook',
      img: 'assets/projets/5-eventbook.png',
      desc: 'Application web permettant de créer, publier, planifier et gérer des événements ainsi que les inscriptions des participants.',
      arch: 'Architecture web MVC en PHP avec gestion sécurisée des utilisateurs, base de données relationnelle et interface responsive.',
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

  document.querySelectorAll('.open-case-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = caseData[btn.dataset.project];
      if (!data) return;
      modalImg.src = data.img;
      modalTag.textContent = data.tag;
      modalTitle.textContent = data.title;
      modalDesc.textContent = data.desc;
      modalArch.textContent = data.arch;
      modalGithub.href = data.github;
      modalStack.innerHTML = data.stack.map((s) => `<span>${s}</span>`).join('');
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  };
  document.getElementById('modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* 8. Filtres du Studio Créatif */
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.studio-card').forEach((card) => {
        card.classList.toggle('hidden', filter !== 'all' && card.dataset.cat !== filter);
      });
    });
  });

  /* 9. Duplication fluide du ruban de certifications */
  const marquee = document.getElementById('certMarquee');
  if (marquee) {
    marquee.innerHTML += marquee.innerHTML;
  }

  /* 10. Copie rapide de l'e-mail + Toast */
  const copyBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toast');
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 2600);
    } catch {
      window.location.href = `mailto:${copyBtn.dataset.email}`;
    }
  });
});