// Mobile menu
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

function setMenu(open) {
    navLinks.classList.toggle('show', open);
    menuToggle.textContent = open ? '✕' : '☰';
    menuToggle.setAttribute('aria-expanded', open);
}

menuToggle.addEventListener('click', () => {
    setMenu(!navLinks.classList.contains('show'));
});

// Close the menu after choosing a link
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMenu(false));
});

// Contact form: opens WhatsApp with the enquiry filled in
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', event => {
    event.preventDefault();

    // Uses the number from the "Chat on WhatsApp" link in index.html
    const link = document.querySelector('a[href^="https://wa.me/"]');
    const number = link.getAttribute('href').split('wa.me/')[1];

    if (!/^\d{11,15}$/.test(number)) {
        alert('WhatsApp number is not set yet. Add it in index.html.');
        return;
    }

    const value = id => document.getElementById(id).value.trim();

    const text = [
        'New enquiry - GENZ CREATORS',
        'Name: ' + value('name'),
        'Email: ' + value('email'),
        'Service: ' + value('service'),
        'Details: ' + value('message')
    ].join('\n');

    window.open('https://wa.me/' + number + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
});

