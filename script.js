// JavaScript for Ocean Theme Interactivity - Subtle and Professional

document.addEventListener('DOMContentLoaded', function() {
    // Check for prefers-reduced-motion to respect user accessibility settings
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        // Subtle wave effect on background using CSS variables for smooth animation
        let waveOffset = 0;
        setInterval(() => {
            waveOffset += 0.5; // Very slow increment for subtle effect
            document.documentElement.style.setProperty('--wave-offset', `${waveOffset}px`);
        }, 100);

        // Add CSS for wave animation via background position
        const waveStyle = document.createElement('style');
        waveStyle.textContent = `
            body {
                background-attachment: fixed;
                animation: subtleWave 20s ease-in-out infinite;
            }
            @keyframes subtleWave {
                0%, 100% { background-position: 0 0; }
                50% { background-position: 10px 0; }
            }
        `;
        document.head.appendChild(waveStyle);

        // Fade-in animation for content sections on scroll
        const contentSections = document.querySelectorAll('div > h1, div > h2, div > p, table');
        const fadeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.1 });

        contentSections.forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
            fadeObserver.observe(section);
        });

        // Smooth scrolling for better reading comfort
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });
        });

        // Gentle hover effect on headings for interactivity
        const headings = document.querySelectorAll('h1, h2');
        headings.forEach(heading => {
            heading.addEventListener('mouseenter', function() {
                this.style.textShadow = '1px 1px 5px rgba(0, 0, 0, 0.4)';
                this.style.transition = 'text-shadow 0.5s ease';
            });
            heading.addEventListener('mouseleave', function() {
                this.style.textShadow = '1px 1px 3px rgba(0, 0, 0, 0.3)';
            });
        });
    }

    // Enable smooth scrolling globally for scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
});
