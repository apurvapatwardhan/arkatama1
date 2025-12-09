document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;

    // --- Site-wide Mouse Position Tracker for Torch Effect ---
    body.addEventListener('mousemove', (e) => {
        const xPercent = (e.clientX / window.innerWidth) * 100;
        const yPercent = (e.clientY / window.innerHeight) * 100;

        document.documentElement.style.setProperty('--gradient-x', `${xPercent}%`);
        document.documentElement.style.setProperty('--gradient-y', `${yPercent}%`);
    });

    document.body.classList.add('loaded');
});