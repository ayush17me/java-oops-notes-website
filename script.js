document.addEventListener('DOMContentLoaded', () => {

  // ─── Sidebar Toggle (Mobile) ───
  const toggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');
  const overlay = document.querySelector('.sidebar-overlay');

  toggle?.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('open');
  });
  overlay?.addEventListener('click', () => {
    sidebar.classList.remove('open');
    overlay.classList.remove('open');
  });

  // ─── Active Link on Scroll ───
  const sections = document.querySelectorAll('.section[id]');
  const links = document.querySelectorAll('.sidebar-link');

  const observerOpts = { rootMargin: '-80px 0px -60% 0px', threshold: 0 };
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.sidebar-link[href="#${entry.target.id}"]`);
        active?.classList.add('active');
      }
    });
  }, observerOpts);
  sections.forEach(s => observer.observe(s));

  // Close sidebar on link click (mobile)
  links.forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        sidebar.classList.remove('open');
        overlay.classList.remove('open');
      }
    });
  });

  // ─── Progress Bar ───
  const progressBar = document.querySelector('.progress');
  window.addEventListener('scroll', () => {
    const scrollTop = document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / scrollHeight) * 100;
    if (progressBar) progressBar.style.width = progress + '%';
  });

  // ─── Back to Top ───
  const backBtn = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backBtn?.classList.add('visible');
    else backBtn?.classList.remove('visible');
  });
  backBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ─── Copy Code Buttons ───
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.parentElement.querySelector('code')?.textContent;
      navigator.clipboard.writeText(code).then(() => {
        btn.textContent = '✓ Copied';
        setTimeout(() => btn.textContent = 'Copy', 1500);
      });
    });
  });

  // ─── Search ───
  const searchInput = document.querySelector('.topbar-search input');
  searchInput?.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const dynamicSections = document.querySelectorAll('.section[id]');
    
    dynamicSections.forEach(section => {
      const heading = section.querySelector('.section-heading');
      const text = heading ? heading.textContent.toLowerCase() : section.textContent.toLowerCase();
      if (!query || text.includes(query)) {
        section.style.display = '';
      } else {
        section.style.display = 'none';
      }
    });
    
    // Filter sidebar links
    document.querySelectorAll('.sidebar-link').forEach(link => {
      const text = link.textContent.toLowerCase();
      if (!query || text.includes(query)) {
        link.style.display = '';
      } else {
        link.style.display = 'none';
      }
    });
    
    // Also show/hide part dividers
    document.querySelectorAll('.part-divider').forEach(d => {
      if (!query) d.style.display = '';
      else d.style.display = 'none';
    });
  });

  // ─── Animate sections on scroll ───
  window.initAnimations = function() {
    const dynamicSections = document.querySelectorAll('.section[id]');
    const animObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0 });

    dynamicSections.forEach(s => {
      s.style.opacity = '0';
      s.style.transform = 'translateY(20px)';
      s.style.transition = 'all 0.6s cubic-bezier(0.4,0,0.2,1)';
      animObserver.observe(s);
    });
  };
});
