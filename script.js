  gsap.registerPlugin(ScrollTrigger);

        const loader = document.querySelector('.loader');
        const loaderText = document.querySelector('.loader-text');
        
        const loadingTl = gsap.timeline();

        loadingTl.from(loaderText, {
            y: 50,
            skewY: 10,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        }).to(loaderText, {
            y: -50,
            skewY: -10,
            opacity: 0,
            duration: 1,
            ease: "power3.in"
        }, "+=0.5").to(loader, {
            scaleY: 0,
            transformOrigin: 'top',
            duration: 1,
            ease: "power3.inOut"
        });
        
        const introTl = gsap.timeline({
            delay: loadingTl.duration() - 0.5
        });

        introTl.from('.line-inner', {
            yPercent: 100,
            duration: 1,
            stagger: 0.1,
            ease: 'power3.out'
        })
        .from('.subtitle', {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: 'power3.out'
        }, "-=0.7")
        .from('.cta-button', {
            opacity: 0,
            y: 20,
            duration: 0.8,
            ease: 'power3.out'
        }, "-=0.7")
        .from('.hero-product-image', {
            opacity: 0,
            scale: 0.5,
            duration: 1.5,
            ease: 'elastic.out(1, 0.5)'
        }, "-=0.8")
        .from(['header', '.scroll-indicator'], {
            opacity: 0,
            duration: 1
        }, "-=1")
        .from('.floating-leaf', {
            opacity: 0,
            scale: 0,
            rotate: '45deg',
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out'
        }, "-=1.2");

        const hero3D = document.querySelector('.hero-3d-container');
        hero3D.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { offsetWidth, offsetHeight } = hero3D;
            
            const xPos = (clientX / offsetWidth) - 0.5;
            const yPos = (clientY / offsetHeight) - 0.5;
            
            const rotationFactor = 30;

            gsap.to('.hero-product-image', {
                rotationY: xPos * rotationFactor,
                rotationX: -yPos * rotationFactor,
                ease: 'power2.out',
                duration: 1
            });

            gsap.to('.floating-leaf', {
                x: -xPos * 50,
                y: -yPos * 50,
                ease: 'power2.out',
                duration: 1.5
            });
            
            gsap.to('.bg-element.one', {
                x: -xPos * 80,
                y: -yPos * 80,
                ease: 'power2.out',
                duration: 2
            });
        });

        gsap.to('.hero-product-image', {
            scale: 1.2,
            y: '5vh',
            ease: 'none',
            scrollTrigger: {
                trigger: '#landing-page',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });

        gsap.to('.hero-text', {
            y: '-20vh',
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
                trigger: '#landing-page',
                start: 'top top',
                end: '70% top',
                scrub: 1
            }
        });
        
        gsap.from('.section-title', {
            y: 100,
            opacity: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#collection-section',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });

        gsap.from('.section-subtitle', {
            y: 100,
            opacity: 0,
            duration: 1,
            delay: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: '#collection-section',
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            }
        });
        
        gsap.utils.toArray('.product-card').forEach((card, i) => {
            gsap.from(card, {
                opacity: 0,
                y: 100,
                scale: 0.9,
                duration: 0.8,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse',
                }
            });
        });