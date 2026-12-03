document.addEventListener('DOMContentLoaded', function() {

    // Highlight the current page in the navigation.
    // A URL ending in "/" (e.g. the site root) is treated as index.html.
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('nav a').forEach(function(link) {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
        }
    });

    // "Back to top" button, shown only after scrolling down.
    const backToTop = document.createElement('button');
    backToTop.className = 'back-to-top';
    backToTop.textContent = '↑ Top';
    backToTop.setAttribute('aria-label', 'Back to top');
    document.body.appendChild(backToTop);

    backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    function toggleBackToTop() {
        backToTop.classList.toggle('visible', window.scrollY > 300);
    }

    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();
});
