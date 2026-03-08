document.addEventListener('DOMContentLoaded', () => {
    console.log('%cلوفينغ هومز - جاهز للعمل 🐾', 'color:#9f1239; font-size:16px; font-weight:600');

    // Hamburger Menu
    const hamburger = document.createElement('div');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '☰';
    document.querySelector('nav').appendChild(hamburger);

    const navLinks = document.querySelector('.nav-links');
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Active link
    const currentPath = window.location.pathname.split("/").pop();
    const links = document.querySelectorAll('.nav-links a');
    
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (href.includes('#') && window.location.hash === '#' + href.split('#')[1])) {
            link.classList.add('active');
        }
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Form handling
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('✅ تم استلام طلبك بنجاح! سنتواصل معك خلال 24 ساعة 🐕');
            form.reset();
        });
    });
});