// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Minimal Cursor Trail implementation
const trail = document.querySelector('.cursor-trail');
const hoverElements = document.querySelectorAll('a, .track-item');

if (window.matchMedia("(pointer: fine)").matches && trail) {
    document.addEventListener('mousemove', (e) => {
        gsap.to(trail, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.15,
            ease: "power2.out"
        });
    });

    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => trail.classList.add('hovered'));
        el.addEventListener('mouseleave', () => trail.classList.remove('hovered'));
    });
}

// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Initialization & Preloader Timeline
const preloaderTl = gsap.timeline();

// Block scroll during preloader
document.body.style.overflow = 'hidden';
window.scrollTo(0, 0);

// 1. Cinematic Logo Reveal (Focus Pull & Scale)
preloaderTl.fromTo('.preloader-logo', 
    { scale: 0.5, opacity: 0, filter: "blur(20px) drop-shadow(0 0 0px rgba(0, 229, 255, 0))" },
    { scale: 1.2, opacity: 1, filter: "blur(0px) drop-shadow(0 0 40px rgba(0, 229, 255, 0.8))", duration: 1.5, ease: "power4.out", delay: 0.2 }
)
// 1.5. Suspenseful Breathing / Glow effect
.to('.preloader-logo', {
    scale: 1.15,
    filter: "blur(0px) drop-shadow(0 0 80px rgba(0, 229, 255, 1))",
    duration: 0.8,
    ease: "sine.inOut",
    yoyo: true,
    repeat: 1
})
// 2. Epic Zoom-Through (Fly into the camera)
.to('.preloader-logo', {
    scale: 15,
    opacity: 0,
    filter: "blur(10px)",
    duration: 1,
    ease: "power4.in"
}, "+=0.1")
.to('.preloader', {
    opacity: 0,
    duration: 0.5,
    ease: "power2.out",
    onComplete: () => {
        document.querySelector('.preloader').style.display = 'none';
        document.body.style.overflow = 'auto'; // allow scroll
        document.body.style.overflowX = 'hidden';
    }
}, "<0.5")
// 3. Zoom Hero Title OUT from huge to normal (impactful entrance)
.from('.hero-title-img', {
    scale: 4,
    y: 100,
    opacity: 0,
    duration: 1.8,
})
// 4. Cinematic Subtitle Spread
.from('.hero-subtitle', {
    opacity: 0,
    y: 10,
    letterSpacing: "15px",
    duration: 1.5,
    ease: "power2.out"
}, "-=1");

// About Section Reveal
const aboutTimeline = gsap.timeline({
    scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
        end: "bottom 80%",
        toggleActions: "play none none reverse"
    }
});

aboutTimeline.from('.about .section-title', {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
})
.from('.about-text .fade-text', {
    y: 30,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.2
}, "-=0.5")
.from('.about-characters-img', {
    x: 50,
    scale: 0.95,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
}, "-=0.8")
.from('.glass-pane', {
    scale: 0.8,
    opacity: 0,
    duration: 1.2,
    ease: "back.out(1.7)"
}, "-=0.8");

// Members Section Reveal
const membersTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".members",
        start: "top 80%",
        toggleActions: "play none none reverse"
    }
});

membersTl.from('.members .section-title', {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
})
.from('.member-card', {
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power2.out"
}, "-=0.5");

// Tracks Section Reveal
const tracksTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".tracks",
        start: "top 80%",
        toggleActions: "play none none reverse"
    }
});

tracksTl.from('.tracks .section-title', {
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
})
.from('.video-card', {
    y: 40,
    opacity: 0,
    scale: 0.95,
    duration: 0.8,
    stagger: 0.15,
    ease: "back.out(1.2)"
}, "-=0.5");
