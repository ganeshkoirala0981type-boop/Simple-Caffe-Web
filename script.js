// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Hamburger Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // 2. Active Navigation Link Highlighting
    // This ensures the correct tab is highlighted based on the current page URL
    const currentLocation = location.href;
    const navItems = document.querySelectorAll('.nav-links a');

    navItems.forEach(item => {
        if (item.href === currentLocation) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // 3. Dynamic Copyright Year (Ensures it stays updated, currently set to 2026)
    const yearSpan = document.querySelectorAll('footer p');
    yearSpan.forEach(p => {
        p.innerHTML = p.innerHTML.replace('2026', new Date().getFullYear());
    });

    // 4. Smooth Scroll for any internal anchor links (if added later)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});