// ===== مكتبة المعرفة — script.js =====

document.addEventListener('DOMContentLoaded', () => {

  // تفعيل الرابط النشط في القائمة حسب الصفحة الحالية
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    if (link.getAttribute('href') === current) link.classList.add('active');
  });

  // فتح/إغلاق القائمة في الجوال
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const navCta = document.querySelector('.nav-cta');
  if (toggle) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      if (navCta) navCta.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      navLinks.style.cssText = isOpen
        ? 'display:flex;flex-direction:column;position:absolute;top:76px;inset-inline:0;background:#fff;padding:16px 24px;box-shadow:0 12px 24px rgba(15,27,60,.1);'
        : '';
      if (navCta) navCta.style.cssText = isOpen
        ? 'display:flex;flex-direction:column;position:absolute;top:230px;inset-inline:0;background:#fff;padding:0 24px 20px;gap:10px;'
        : '';
    });
  }

  // أنيميشن الظهور عند التمرير
  const revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => observer.observe(el));
  }

  // فلاتر صفحة الكتب
  const chips = document.querySelectorAll('.filter-chip');
  const bookCards = document.querySelectorAll('[data-category]');
  if (chips.length) {
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        const cat = chip.dataset.filter;
        bookCards.forEach(card => {
          const show = cat === 'all' || card.dataset.category === cat;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }

  // بحث صفحة الكتب
  const searchInput = document.querySelector('#bookSearch');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.trim().toLowerCase();
      bookCards.forEach(card => {
        const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
        card.style.display = title.includes(q) ? '' : 'none';
      });
    });
  }

  // نموذج تسجيل الدخول
  const loginForm = document.querySelector('#loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      const alertBox = document.querySelector('#loginAlert');
      const email = document.querySelector('#email').value.trim();
      const password = document.querySelector('#password').value.trim();

      if (!email || !password) {
        showAlert(alertBox, 'يرجى تعبئة جميع الحقول.', 'error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showAlert(alertBox, 'يرجى إدخال بريد إلكتروني صحيح.', 'error');
        return;
      }
      showAlert(alertBox, 'تم تسجيل الدخول بنجاح! جاري التحويل...', 'success');
loginForm.reset();
setTimeout(() => {
  window.location.href = 'index.html';
}, 1200);
    });
  }

  // نموذج التواصل
  const contactForm = document.querySelector('#contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      const alertBox = document.querySelector('#contactAlert');
      const name = document.querySelector('#name').value.trim();
      const email = document.querySelector('#cemail').value.trim();
      const message = document.querySelector('#message').value.trim();

      if (!name || !email || !message) {
        showAlert(alertBox, 'يرجى تعبئة جميع الحقول المطلوبة.', 'error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showAlert(alertBox, 'يرجى إدخال بريد إلكتروني صحيح.', 'error');
        return;
      }
      showAlert(alertBox, 'تم إرسال رسالتك بنجاح! سنتواصل معك قريبًا.', 'success');
      contactForm.reset();
    });
  }

  function showAlert(box, msg, type) {
    if (!box) return;
    box.textContent = msg;
    box.className = `alert show alert-${type}`;
  }
});