// 1. Update active underline in the top pill navbar when scrolling or clicking
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main, section');

window.addEventListener('scroll', () => {
  let currentSection = 'home';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
});

// 2. Handle Contact Form submission
const contactForm = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault(); // Prevents page reload

  const name = document.getElementById('senderName').value;
  feedback.textContent = `Thanks, ${name}! Your message has been received by Abenezer.`;
  contactForm.reset();
});

// 3. Resume button alert (replace href in HTML with your PDF file later)
const resumeBtn = document.getElementById('resumeBtn');
resumeBtn.addEventListener('click', (event) => {
  if (resumeBtn.getAttribute('href') === '#contact') {
    event.preventDefault();
    alert('Tip: Add a resume.pdf file to your folder and link it in index.html!');
  }
});