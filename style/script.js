// Floating button: jumps to the next section, or back to the top near the end.
const scrollButton = document.getElementById('scrollButton');
const sections = [...document.querySelectorAll('main > section')];

function updateButton() {
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 200;
    scrollButton.classList.toggle('up-mode', atEnd);
    scrollButton.setAttribute('aria-label', atEnd ? 'Back to top' : 'Next section');
}

scrollButton.addEventListener('click', () => {
    if (scrollButton.classList.contains('up-mode')) {
        window.scrollTo({ top: 0 }); // CSS scroll-behavior decides smooth vs instant
        return;
    }
    const navHeight = document.querySelector('.site-nav').offsetHeight;
    const next = sections.find(s => s.getBoundingClientRect().top > navHeight + 10);
    if (next) next.scrollIntoView();
});

window.addEventListener('scroll', updateButton, { passive: true });
updateButton();

// GitHub contributions calendar
(function initGitHubCalendar() {
    const calendarEl = document.querySelector('.github-calendar-container .calendar');
    if (!calendarEl || typeof GitHubCalendar !== 'function') return;

    GitHubCalendar(calendarEl, 'AsianTaquito', { responsive: true, global_stats: false })
        .then(() => {
            // Drop the library's extra headings and skip links; the section has its own heading.
            calendarEl.querySelectorAll('h2, h3, a, .sr-only').forEach(el => {
                const text = el.textContent.toLowerCase();
                if (['skip to', 'contribution', 'graph', 'list'].some(t => text.includes(t))) el.remove();
            });
        })
        .catch(() => {
            calendarEl.textContent = 'GitHub activity could not be loaded. See it on GitHub instead.';
        });
})();
