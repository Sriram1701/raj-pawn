document.addEventListener('DOMContentLoaded', () => {
  const displayPanel = document.querySelector('.hero-right-display');
  const heroBg = document.getElementById('heroBg');
  const siteNav = document.getElementById('siteNav');
  const canvas = document.getElementById('ambientCanvas');
  const ctx = canvas.getContext('2d');

  // 1. Line-by-Line Cinematic Text Entrance Sequence via GSAP
  const masterTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
  
  masterTl.to(siteNav, { y: 0, opacity: 1, duration: 0.8 })
          .to('.animate-line-inner', {
            y: '0%',
            opacity: 1,
            duration: 1.1,
            stagger: 0.15
          }, '-=0.4')
          .to('#heroDesc', { opacity: 1, y: 0, duration: 0.9 }, '-=0.7')
          .to('#heroCta', { opacity: 1, y: 0, duration: 0.9 }, '-=0.8');

  // 2. Interactive Parallax Effect for Left Image Panel
  if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    displayPanel.addEventListener('mousemove', (e) => {
      const { width, height } = displayPanel.getBoundingClientRect();
      const moveX = (e.clientX / width - 0.5) * 18;
      const moveY = (e.clientY / height - 0.5) * 10;
      gsap.to(heroBg, { x: moveX, y: moveY, duration: 1.1, ease: 'power2.out' });
    });
    displayPanel.addEventListener('mouseleave', () => {
      gsap.to(heroBg, { x: 0, y: 0, duration: 1.2, ease: 'power2.out' });
    });
  }

  // 3. Ambient Gold Floating Particle Loop
  let particles = [];
  const particleCount = 20;

  function resizeCanvas() {
    if(canvas && displayPanel) {
      canvas.width = displayPanel.clientWidth;
      canvas.height = displayPanel.clientHeight;
    }
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class GoldenParticle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height;
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + Math.random() * 20;
      this.size = Math.random() * 1.4 + 0.4;
      this.speedY = -(Math.random() * 0.3 + 0.15);
      this.speedX = (Math.random() - 0.5) * 0.15;
      this.alpha = Math.random() * 0.35 + 0.1;
    }
    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      if (this.y < 0) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(244, 208, 111, ${this.alpha})`;
      ctx.shadowBlur = this.size * 3;
      ctx.shadowColor = '#d4af37';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) particles.push(new GoldenParticle());

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.shadowBlur = 0; 
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // 4. Global Content Scroll-Reveal Mechanism (Intersection Observer)
  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    revealElements.forEach(el => obs.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('in'));
  }
});