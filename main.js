/* ===== Sticky header color on scroll ===== */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('sticky', window.scrollY > 40);
});

/* ===== Mobile nav toggle (Hamburger) ===== */
const toggleBtn = document.querySelector('.nav__toggle');
const navList  = document.getElementById('navMenu');

if (toggleBtn){
  toggleBtn.addEventListener('click', () => {
    const open = navList.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  // إغلاق القائمة بعد اختيار لينك
  navList.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    navList.classList.remove('is-open');
    toggleBtn.setAttribute('aria-expanded','false');
  }));
}

/* ===== Reveal on scroll (fade-in) ===== */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){ entry.target.classList.add('is-visible'); }
  });
},{ threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

/* ===== Menu Filtering ===== */
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // حالة زر نشط
    filterButtons.forEach(b => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const cat = btn.dataset.category;
    menuItems.forEach(item => {
      const show = (cat === 'all') || (item.dataset.category === cat);
      item.style.display = show ? 'block' : 'none';
    });
  });
});

/* ===== Countdown (Special Offer) ===== */
/*  التاريخ اللي تحت بتاريخ انتهاء العرض */
const target = new Date('2025-12-31T10:59:59').getTime();
const countdownEl = document.getElementById('countdown');

function tick(){
  const now = Date.now();
  let diff = target - now;

  if (diff <= 0){
    countdownEl.textContent = 'Offer Expired';
    clearInterval(timer);
    return;
  }
  // حساب أيام/ساعات/دقائق/ثواني
  const d = Math.floor(diff / (1000*60*60*24));
  diff %= (1000*60*60*24);
  const h = Math.floor(diff / (1000*60*60));
  diff %= (1000*60*60);
  const m = Math.floor(diff / (1000*60));
  diff %= (1000*60);
  const s = Math.floor(diff / 1000);

  // صيغة 09 : 12 : 58
  const pad = n => String(n).padStart(2,'0');
  countdownEl.textContent = `${pad(d)} : ${pad(h)} : ${pad(m)} : ${pad(s)}`;
}
const timer = setInterval(tick, 1000);
tick();

/* ===== Testimonials Slider (manual prev/next) ===== */
const testimonials = document.querySelectorAll('.testimonial');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let index = 0;

function showTestimonial(i) {
  testimonials.forEach(t => t.classList.remove('is-active'));
  testimonials[i].classList.add('is-active');
}

prevBtn.addEventListener('click', () => {
  index = (index - 1 + testimonials.length) % testimonials.length;
  showTestimonial(index);
});

nextBtn.addEventListener('click', () => {
  index = (index + 1) % testimonials.length;
  showTestimonial(index);
});

// أول شهادة تظهر
showTestimonial(index);

/* ===== Simple form handler (no backend) ===== */
const form = document.getElementById('reservation-form');
const formMsg = document.getElementById('formMsg');

if (form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name   = document.getElementById('name').value.trim();
    const phone  = document.getElementById('phone').value.trim();
    const date   = document.getElementById('date').value;
    const people = document.getElementById('people').value;

    if (!name || !phone || !date || !people){
      formMsg.textContent = 'Please fill all fields.';
      formMsg.style.color = '#c0392b';
      return;
    }
    formMsg.textContent = 'Reservation sent! We will contact you soon.';
    formMsg.style.color = '#27ae60';
    form.reset();
  });
}