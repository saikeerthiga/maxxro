document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 600); // Wait for transition
        }, 1000); // Minimum display time
    }

    // 2. Sticky Navbar
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 3. Mobile Menu Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const closeMenu = document.querySelector('.close-menu');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

    if (mobileToggle && mobileOverlay && closeMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });

        closeMenu.addEventListener('click', () => {
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileOverlay.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // 4. Smooth Scrolling for Anchor Links (Handled by CSS html { scroll-behavior: smooth; } mostly, 
    // but we can add an offset for the sticky header if needed. CSS scroll-padding-top is better, let's just rely on CSS or add simple JS if CSS isn't enough)
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                // Get header height for offset
                const headerOffset = navbar.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
    
    // Set minimum date for appointment to today (prevent past dates)
    const dateInput = document.getElementById('date');
    const timeInput = document.getElementById('time');
    if (dateInput) {
        const today = new Date();
        const yyyy = today.getFullYear();
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const dd = String(today.getDate()).padStart(2, '0');
        const todayStr = `${yyyy}-${mm}-${dd}`;
        dateInput.min = todayStr;

        // When today is selected, block past & current time
        function updateTimeMin() {
            if (dateInput.value === todayStr) {
                const now = new Date();
                const h = String(now.getHours()).padStart(2, '0');
                const m = String(now.getMinutes() + 1).padStart(2, '0');
                timeInput.min = `${h}:${m}`;
            } else {
                timeInput.removeAttribute('min');
            }
        }

        dateInput.addEventListener('change', updateTimeMin);
        timeInput.addEventListener('focus', updateTimeMin);
    }

    // 5. Form Submission (Redirect to WhatsApp)
    const form = document.getElementById('appointment-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const email = document.getElementById('email').value;
            const dateVal = document.getElementById('date').value;
            const timeVal = document.getElementById('time').value;
            const source = document.getElementById('source').value;
            const message = document.getElementById('message').value;

            // Format date and time into a readable string
            let formattedDatetime = '';
            if (dateVal && timeVal) {
                const dtObj = new Date(`${dateVal}T${timeVal}`);
                formattedDatetime = dtObj.toLocaleString('en-IN', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: true
                });
            }
            
            // Build plain text message and URL-encode it entirely
            const waNumber = "917550084480";
            const plainMessage = `*New Appointment Request*\n\n` +
                                 `*Name:* ${name}\n` +
                                 `*Phone:* ${phone}\n` +
                                 `*Email:* ${email}\n` +
                                 `*Date & Time:* ${formattedDatetime}\n` +
                                 `*Source:* ${source}\n` +
                                 `*Message:* ${message || 'N/A'}`;
            
            const waLink = `https://wa.me/${waNumber}?text=${encodeURIComponent(plainMessage)}`;
            
            // Visual feedback
            const btn = form.querySelector('.submit-btn');
            const originalText = btn.textContent;
            btn.textContent = 'Redirecting to WhatsApp...';
            btn.style.backgroundColor = '#25D366'; // WhatsApp Green
            btn.style.color = '#fff';
            
            // Open WhatsApp in a new tab after a short delay
            setTimeout(() => {
                window.open(waLink, '_blank');
                
                // Reset button and form
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = '';
                    btn.style.color = '';
                    form.reset();
                }, 2000);
            }, 800);
        });
    }
    // 6. Initialize Gallery Swiper
    const gallerySwiper = new Swiper('.gallery-swiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        centeredSlides: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            640: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        }
    });

    // 7. Lightbox Functionality
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const galleryCards = document.querySelectorAll('.gallery-card');

    galleryCards.forEach(card => {
        card.addEventListener('click', () => {
            const img = card.querySelector('img');
            
            lightbox.style.display = 'block';
            lightboxImg.src = img.src;
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.style.display = 'none';
            document.body.style.overflow = '';
        });
    }

    // 8. Scroll Reveal Animation
    const sections = document.querySelectorAll('section');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-active');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, revealOptions);

    sections.forEach(section => {
        section.classList.add('reveal-hidden');
        revealObserver.observe(section);
    });


    // 9. Video Volume Initialization
    const gymVideo = document.querySelector('.video-container video');
    if (gymVideo) {
        gymVideo.volume = 1.0;
    }
});
