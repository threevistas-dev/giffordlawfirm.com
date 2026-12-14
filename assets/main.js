// Sticky header shadow
const hdr = document.getElementById('hdr');
if (hdr) addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 20));

// Mega menus: hover intent (desktop), click/keyboard, accordion (mobile)
const menu = document.getElementById('menu');
const burger = document.getElementById('burger');
if (menu) {
  const dds = [...menu.querySelectorAll('.has-dd')];
  const desk = () => innerWidth > 1199;
  function closeAll(except) {
    dds.forEach(d => {
      if (d !== except) {
        d.classList.remove('open');
        d.firstElementChild.setAttribute('aria-expanded', 'false');
      }
    });
  }
  dds.forEach(li => {
    let t;
    const trig = li.firstElementChild;
    li.addEventListener('mouseenter', () => {
      if (!desk()) return;
      clearTimeout(t);
      t = setTimeout(() => {
        closeAll(li);
        li.classList.add('open');
        trig.setAttribute('aria-expanded', 'true');
      }, 90);
    });
    li.addEventListener('mouseleave', () => {
      if (!desk()) return;
      clearTimeout(t);
      t = setTimeout(() => {
        li.classList.remove('open');
        trig.setAttribute('aria-expanded', 'false');
      }, 180);
    });
    li.addEventListener('focusin', () => {
      if (desk()) {
        closeAll(li);
        li.classList.add('open');
        trig.setAttribute('aria-expanded', 'true');
      }
    });
    trig.addEventListener('click', e => {
      if (desk()) {
        closeAll();
        return;
      }
      if (e.target.closest('.caret') || !li.classList.contains('expanded')) {
        e.preventDefault();
        li.classList.toggle('expanded');
        return;
      }
      menu.classList.remove('open');
      closeAll();
    });
  });
  document.addEventListener('click', e => { if (!menu.contains(e.target)) closeAll(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeAll();
      menu.classList.remove('open');
    }
  });
  if (burger) burger.onclick = () => menu.classList.toggle('open');
  menu.querySelectorAll('.mega a, .menu > li:not(.has-dd) > a').forEach(a =>
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      closeAll();
    })
  );

  // Active navigation state (top-level item + submenu item + parent)
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const topItems = [...menu.children].filter(el => el.tagName === 'LI');
  let matchedTop = false;

  topItems.forEach(li => {
    const a = li.firstElementChild;
    const href = (a && a.getAttribute('href') || '').toLowerCase();
    if (!href || href.includes('#')) return;
    if (href === page) {
      a.classList.add('active');
      li.classList.add('active');
      matchedTop = true;
    }
  });

  if (!matchedTop) {
    let matchedSub = false;
    topItems.forEach(li => {
      li.querySelectorAll('.mega a[href]').forEach(sub => {
        const href = (sub.getAttribute('href') || '').toLowerCase();
        if (!href || href.includes('#')) return;
        if (href === page) {
          sub.classList.add('active');
          li.classList.add('active');
          if (li.firstElementChild) li.firstElementChild.classList.add('active');
          matchedSub = true;
        }
      });
    });

    if (!matchedSub && (page === 'workers-compensation.html' || page === 'practice-areas.html' || page.startsWith('practice-'))) {
      const claimsLi = topItems[1];
      if (claimsLi) {
        claimsLi.classList.add('active');
        if (claimsLi.firstElementChild) claimsLi.firstElementChild.classList.add('active');
      }
    }
  }
}

// Active state for topbar links (Blog / Areas Served)
const topLinks = document.querySelectorAll('.topbar .links a[href]');
if (topLinks.length) {
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  topLinks.forEach(a => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (href === page || (href === 'blog.html' && page.startsWith('blog-')) || (href === 'locations.html' && page.startsWith('location-'))) {
      a.classList.add('active');
    }
  });
}

// Custom computer-mouse cursor (desktop / fine pointers only)
(function () {
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  const c = document.getElementById('mcur'), rip = document.getElementById('mrip');
  if (!c || !rip) return;
  document.documentElement.classList.add('has-mcur');
  let x = -100, y = -100, raf = 0;
  const paint = () => { raf = 0; c.style.transform = `translate(${x - 9}px,${y}px)`; };
  addEventListener('mousemove', e => {
    x = e.clientX; y = e.clientY;
    const t = e.target;
    const typing = t.closest && t.closest('input:not([type=radio]):not([type=checkbox]),textarea,iframe');
    c.classList.toggle('on', !typing);
    c.classList.toggle('link', !!(t.closest && t.closest('a,button,label,[role=button],.aw,.dots i')));
    if (!raf) raf = requestAnimationFrame(paint);
  }, { passive: true });
  addEventListener('mousedown', e => {
    if (e.button !== 0) return;
    c.classList.add('down');
    rip.classList.remove('go');
    void rip.offsetWidth;
    rip.classList.add('go');
  });
  addEventListener('mouseup', () => c.classList.remove('down'));
  document.addEventListener('mouseleave', () => c.classList.remove('on'));
  addEventListener('blur', () => c.classList.remove('on', 'down'));
})();

// Chat widget
const cb = document.getElementById('chatbox');
if (cb) {
  const chatBtn = document.getElementById('chatBtn');
  const chatClose = document.getElementById('chatClose');
  const chatForm = document.getElementById('chatForm');
  if (chatBtn) chatBtn.onclick = () => cb.classList.toggle('open');
  if (chatClose) chatClose.onclick = () => cb.classList.remove('open');
  if (chatForm) chatForm.onclick = () => cb.classList.remove('open');
}

// Scroll reveal
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const io = new IntersectionObserver(
    es => es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    }),
    { threshold: .12 }
  );
  revealEls.forEach(el => io.observe(el));
}
