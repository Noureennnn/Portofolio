/* Disable scroll restoration to start from top on reload */
history.scrollRestoration = 'manual';

/* Smooth scrolling for navigation links */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

/* Intersection Observer for fade-in and slide-in animations */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            entry.target.classList.add('slide-in');
        }
    });
}, observerOptions);

/* Observe all sections */
document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
});

/* Highlight active navigation link on scroll */
const navLinks = document.querySelectorAll('.nav-menu a');
const sections = document.querySelectorAll('.section');

function highlightNav() {
    let scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNav);

/* Initial call to set active link on page load */
highlightNav();

/* Typing effect for hero title */
const heroTitle = document.querySelector('.hero h2');
const text = heroTitle.textContent;
heroTitle.textContent = '';
let i = 0;

function typeWriter() {
    if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}

setTimeout(typeWriter, 1000); // Start typing after 1 second

/* Scroll to top on page load to ensure starting from top on reload */
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
});
