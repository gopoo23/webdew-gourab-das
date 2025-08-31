const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.style.display === 'flex';
    navLinks.style.display = isOpen ? 'none' : 'flex';
    menuBtn.setAttribute('aria-expanded', String(!isOpen));
  });
}

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReduced) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.08 });

  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
}


document.querySelectorAll('.feature-card img').forEach(img => {
  const staticSrc = img.getAttribute('src');
  const gifSrc = img.getAttribute('data-gif');

  img.addEventListener('mouseenter', () => {
    img.setAttribute('src', gifSrc);
  });
  img.addEventListener('mouseleave', () => {
    img.setAttribute('src', staticSrc);
  });
});

document.querySelectorAll(".step-header").forEach(header => {
  header.addEventListener("click", () => {
    const step = header.parentElement;
    step.classList.toggle("active");
  });
});

const faqs = document.querySelectorAll(".faq-item");

faqs.forEach((faq) => {
  faq.querySelector(".faq-question").addEventListener("click", () => {
    faqs.forEach((item) => {
      if (item !== faq) {
        item.classList.remove("active");
        item.querySelector(".faq-answer").classList.remove("active");
        item.querySelector(".icon").textContent = "+";
      }
    });

    faq.classList.toggle("active");
    const answer = faq.querySelector(".faq-answer");
    const icon = faq.querySelector(".icon");

    if (faq.classList.contains("active")) {
      answer.classList.add("active");
      icon.textContent = "−";
    } else {
      answer.classList.remove("active");
      icon.textContent = "+";
    }
  });
});

const slider = document.querySelector(".work-slider");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

if (slider && prevBtn && nextBtn) {
  nextBtn.addEventListener("click", () => {
    slider.scrollBy({ left: 350, behavior: "smooth" });
  });

  prevBtn.addEventListener("click", () => {
    slider.scrollBy({ left: -350, behavior: "smooth" });
  });
}
