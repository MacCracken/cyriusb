// Main JavaScript Module
class SonicArchitect {
    constructor() {
        this.initializeElements();
        this.bindEvents();
        this.initializeScrollEffects();
        this.initializeParallax();
    }

    initializeElements() {
        this.sections = document.querySelectorAll('section');
        this.scrollIndicator = document.querySelector('.scroll-indicator');
        this.genreCards = document.querySelectorAll('.genre-card');
        this.albumCards = document.querySelectorAll('.album-card');
    }

    bindEvents() {
        // Smooth scroll for navigation
        this.bindSmoothScroll();
        
        // Intersection Observer for animations
        this.initializeIntersectionObserver();
        
        // Hover effects
        this.bindHoverEffects();
        
        // Keyboard shortcuts
        this.bindKeyboardShortcuts();
        
        // Touch gestures for mobile
        this.bindTouchGestures();
    }

    bindSmoothScroll() {
        // Scroll indicator click
        if (this.scrollIndicator) {
            this.scrollIndicator.addEventListener('click', () => {
                const nextSection = this.sections[1];
                if (nextSection) {
                    nextSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }

        // Internal links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }

    initializeScrollEffects() {
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            const scrollDirection = currentScrollY > lastScrollY ? 'down' : 'up';
            
            // Hide/show scroll indicator
            if (this.scrollIndicator) {
                if (currentScrollY > 100) {
                    this.scrollIndicator.style.opacity = '0';
                } else {
                    this.scrollIndicator.style.opacity = '1';
                }
            }
            
            // Parallax effects
            this.updateParallax(currentScrollY);
            
            // Update active section
            this.updateActiveSection(currentScrollY);
            
            lastScrollY = currentScrollY;
        });
    }

    initializeParallax() {
        this.parallaxElements = document.querySelectorAll('.hero-image, .background-overlay');
    }

    updateParallax(scrollY) {
        this.parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrollY * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    initializeIntersectionObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    this.animateElement(entry.target);
                }
            });
        }, options);

        // Observe all sections and cards
        this.sections.forEach(section => observer.observe(section));
        this.genreCards.forEach(card => observer.observe(card));
        this.albumCards.forEach(card => observer.observe(card));
    }

    animateElement(element) {
        element.style.animation = 'fadeInUp 0.8s ease forwards';
    }

    updateActiveSection(scrollY) {
        this.sections.forEach((section, index) => {
            const rect = section.getBoundingClientRect();
            const isInView = rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2;
            
            if (isInView) {
                section.classList.add('active');
                // Update URL hash without jumping
                history.replaceState(null, null, `#${section.id}`);
            } else {
                section.classList.remove('active');
            }
        });
    }

    bindHoverEffects() {
        // Genre cards hover effect
        this.genreCards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.addHoverEffect(e.target, 'pulse');
            });
            
            card.addEventListener('mouseleave', (e) => {
                this.removeHoverEffect(e.target);
            });
        });

        // Album cards hover effect
        this.albumCards.forEach(card => {
            card.addEventListener('mouseenter', (e) => {
                this.addHoverEffect(e.target, 'glow');
            });
            
            card.addEventListener('mouseleave', (e) => {
                this.removeHoverEffect(e.target);
            });
        });
    }

    addHoverEffect(element, type) {
        switch (type) {
            case 'pulse':
                element.style.animation = 'pulse 0.5s ease infinite';
                break;
            case 'glow':
                element.style.boxShadow = '0 0 30px rgba(0, 212, 255, 0.5)';
                break;
        }
    }

    removeHoverEffect(element) {
        element.style.animation = '';
        element.style.boxShadow = '';
    }

    bindKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Space bar to play/pause
            if (e.code === 'Space' && e.target.tagName !== 'INPUT') {
                e.preventDefault();
                if (window.audioPlayer) {
                    window.audioPlayer.togglePlayPause();
                }
            }
            
            // Arrow keys for navigation
            if (e.code === 'ArrowDown') {
                e.preventDefault();
                this.scrollToNextSection();
            } else if (e.code === 'ArrowUp') {
                e.preventDefault();
                this.scrollToPrevSection();
            }
            
            // Number keys for tracks
            if (e.key >= '1' && e.key <= '6') {
                const trackIndex = parseInt(e.key) - 1;
                const trackIds = Object.keys(window.audioPlayer?.tracks || {});
                if (trackIds[trackIndex]) {
                    window.audioPlayer.loadTrack(trackIds[trackIndex]);
                    window.audioPlayer.play();
                }
            }
        });
    }

    bindTouchGestures() {
        let touchStartY = 0;
        let touchEndY = 0;
        
        document.addEventListener('touchstart', (e) => {
            touchStartY = e.changedTouches[0].screenY;
        });
        
        document.addEventListener('touchend', (e) => {
            touchEndY = e.changedTouches[0].screenY;
            this.handleSwipe(touchStartY, touchEndY);
        });
    }

    handleSwipe(startY, endY) {
        const swipeThreshold = 50;
        const diff = startY - endY;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe up - next section
                this.scrollToNextSection();
            } else {
                // Swipe down - previous section
                this.scrollToPrevSection();
            }
        }
    }

    scrollToNextSection() {
        const currentSection = document.querySelector('section.active');
        if (currentSection) {
            const nextSection = currentSection.nextElementSibling;
            if (nextSection && nextSection.tagName === 'SECTION') {
                nextSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }

    scrollToPrevSection() {
        const currentSection = document.querySelector('section.active');
        if (currentSection) {
            const prevSection = currentSection.previousElementSibling;
            if (prevSection && prevSection.tagName === 'SECTION') {
                prevSection.scrollIntoView({ behavior: 'smooth' });
            }
        }
    }

    // Utility methods
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
    
    .visible {
        opacity: 1 !important;
    }
    
    section {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
    
    section.visible {
        opacity: 1;
    }
`;
document.head.appendChild(style);

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.sonicArchitect = new SonicArchitect();
    
    // Initialize with first section visible
    const firstSection = document.querySelector('section');
    if (firstSection) {
        firstSection.classList.add('visible');
    }
});