document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. CUSTOM PREMIUM CURSOR
       ========================================================================== */
    const cursor = document.getElementById('customCursor');
    const follower = document.getElementById('customCursorFollower');
    
    if (cursor && follower && window.innerWidth >= 1024) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            
            // Follower lag animation
            setTimeout(() => {
                follower.style.left = `${e.clientX}px`;
                follower.style.top = `${e.clientY}px`;
            }, 60);
        });

        // Hover effect for interactive elements
        const hoverables = document.querySelectorAll('a, button, input, select, textarea, .portfolio-item, .filter-btn, .slider-btn');
        hoverables.forEach(item => {
            item.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            item.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
        });
    }

    /* ==========================================================================
       2. STICKY HEADER & SCROLL SPY
       ========================================================================== */
    const header = document.getElementById('mainHeader');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
        // Sticky transition
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll Spy (highlight active menu link)
        let currentSectionId = 'home';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === currentSectionId) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       3. MOBILE NAVIGATION MENU
       ========================================================================== */
    const mobileToggle = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu on clicking links
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================================================
       4. HERO BANNER SLIDESHOW
       ========================================================================== */
    const heroSlides = document.querySelectorAll('#heroSlider .slide');
    const prevBtn = document.getElementById('heroPrevBtn');
    const nextBtn = document.getElementById('heroNextBtn');
    const dotsContainer = document.getElementById('heroSliderDots');
    
    let currentSlide = 0;
    const slideCount = heroSlides.length;
    let slideTimer;

    // Generate Dots
    if (dotsContainer) {
        for (let i = 0; i < slideCount; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    const dots = document.querySelectorAll('#heroSliderDots .dot');

    function updateSlidePosition() {
        heroSlides.forEach((slide, index) => {
            slide.classList.remove('active');
            if (dots[index]) dots[index].classList.remove('active');
        });
        heroSlides[currentSlide].classList.add('active');
        if (dots[currentSlide]) dots[currentSlide].classList.add('active');
    }

    function goToSlide(n) {
        currentSlide = (n + slideCount) % slideCount;
        updateSlidePosition();
        resetSlideTimer();
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function prevSlide() {
        goToSlide(currentSlide - 1);
    }

    function resetSlideTimer() {
        clearInterval(slideTimer);
        slideTimer = setInterval(nextSlide, 6000); // 6s cycle
    }

    if (nextBtn && prevBtn) {
        nextBtn.addEventListener('click', nextSlide);
        prevBtn.addEventListener('click', prevSlide);
        resetSlideTimer();
    }

    /* ==========================================================================
       5. PORTFOLIO GALLERY GENERATOR (24 IMAGES)
       ========================================================================== */
    const portfolioGrid = document.getElementById('portfolioGrid');
    
    // Categorized layout data mapping to all 24 Scene JPEGs
    const portfolioItems = [
        { id: 1, img: 'Scene 1.jpeg', title: 'Metropolitan Penthouse Lounge', category: 'living', size: 'col-span-2' },
        { id: 2, img: 'Scene 2.jpeg', title: 'Modernist Living Salon', category: 'living', size: '' },
        { id: 3, img: 'Scene 3.jpeg', title: 'The Terrace Lounge', category: 'living', size: '' },
        { id: 4, img: 'Scene 4.jpeg', title: 'Modern Kitchen & Island', category: 'kitchen', size: '' },
        { id: 5, img: 'Scene 5.jpeg', title: 'Contemporary Minimal Dining', category: 'kitchen', size: '' },
        { id: 6, img: 'Scene 6.jpeg', title: 'Bespoke Study Alcove', category: 'bedroom', size: 'row-span-2' },
        { id: 7, img: 'Scene 7.jpeg', title: 'Clay Plaster Bedroom Suite', category: 'bedroom', size: '' },
        { id: 8, img: 'Scene 8.jpeg', title: 'Warm Sand Living Salon', category: 'living', size: '' },
        { id: 9, img: 'Scene 9.jpeg', title: 'Bespoke Oak Living Space', category: 'living', size: 'col-span-2' },
        { id: 10, img: 'Scene 10.jpeg', title: 'Refined Oak Dining Room', category: 'kitchen', size: '' },
        { id: 11, img: 'Scene 11.jpeg', title: 'Minimalist Kitchen Cabinets', category: 'kitchen', size: '' },
        { id: 12, img: 'Scene 12.jpeg', title: 'Timber Bedstead Sanctuary', category: 'bedroom', size: '' },
        { id: 13, img: 'Scene 13.jpeg', title: 'Linen Curation Bed Suite', category: 'bedroom', size: '' },
        { id: 14, img: 'Scene 14.jpeg', title: 'Creative Co-Working Studio', category: 'commercial', size: 'col-span-2' },
        { id: 15, img: 'Scene 15.jpeg', title: 'Low-Profile Floor Seating', category: 'living', size: '' },
        { id: 16, img: 'Scene 16.jpeg', title: 'Raw Stone & Walnut Kitchen', category: 'kitchen', size: '' },
        { id: 17, img: 'Scene 17.jpeg', title: 'The Morning Sun Breakfast Bar', category: 'kitchen', size: '' },
        { id: 18, img: 'Scene 18.jpeg', title: 'Minimal Oak Walk-in Wardrobe', category: 'bedroom', size: '' },
        { id: 19, img: 'Scene 19.jpeg', title: 'Serene Architecture Studio', category: 'commercial', size: '' },
        { id: 20, img: 'Scene 20.jpeg', title: 'Paper Lantern Living Lounge', category: 'living', size: '' },
        { id: 21, img: 'Scene 21.jpeg', title: 'Earth Tones Reading Pavilion', category: 'living', size: '' },
        { id: 22, img: 'Scene 22.jpeg', title: 'Linear Oak Prep Kitchen', category: 'kitchen', size: '' },
        { id: 23, img: 'Scene 23.jpeg', title: 'Acoustic Solace Bedroom', category: 'bedroom', size: '' },
        { id: 24, img: 'Scene 24.jpeg', title: 'Velocity Premium Lounge', category: 'commercial', size: 'col-span-2' }
    ];

    // Keep track of filtered items for Lightbox
    let filteredItems = [...portfolioItems];

    function renderPortfolio() {
        if (!portfolioGrid) return;
        portfolioGrid.innerHTML = '';
        
        filteredItems.forEach((item, index) => {
            const html = `
                <div class="portfolio-item ${item.size} scroll-reveal" data-id="${item.id}" data-index="${index}">
                    <div class="portfolio-img-container">
                        <img src="Images/${item.img}" alt="${item.title}" loading="lazy">
                    </div>
                    <div class="portfolio-overlay">
                        <span class="portfolio-item-category">${getCategoryLabel(item.category)}</span>
                        <h3 class="portfolio-item-title">${item.title}</h3>
                    </div>
                </div>
            `;
            portfolioGrid.insertAdjacentHTML('beforeend', html);
        });

        // Re-observe dynamic scroll-reveal elements
        setupScrollReveal();

        // Re-attach custom cursor hover states for new items
        if (follower && window.innerWidth >= 1024) {
            const newPortfolioItems = portfolioGrid.querySelectorAll('.portfolio-item');
            newPortfolioItems.forEach(item => {
                item.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
                item.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
            });
        }
    }

    function getCategoryLabel(cat) {
        switch(cat) {
            case 'living': return 'Living Room';
            case 'kitchen': return 'Kitchen & Dining';
            case 'bedroom': return 'Bedroom & Lounge';
            case 'commercial': return 'Commercial Sanctuary';
            default: return 'Architectural Space';
        }
    }

    renderPortfolio();

    /* ==========================================================================
       6. PORTFOLIO FILTERING LOGIC
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Update Active class
            filterButtons.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');

            const filterValue = e.currentTarget.getAttribute('data-filter');

            if (filterValue === 'all') {
                filteredItems = [...portfolioItems];
            } else {
                filteredItems = portfolioItems.filter(item => item.category === filterValue);
            }

            // Animate Grid update
            portfolioGrid.style.opacity = 0;
            setTimeout(() => {
                renderPortfolio();
                portfolioGrid.style.opacity = 1;
            }, 300);
        });
    });

    /* ==========================================================================
       7. LIGHTBOX MODAL GALLERY
       ========================================================================== */
    const lightbox = document.getElementById('portfolioLightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxCategory = document.getElementById('lightboxCategory');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    
    let activeIndex = 0;

    if (portfolioGrid && lightbox) {
        portfolioGrid.addEventListener('click', (e) => {
            const portfolioItem = e.target.closest('.portfolio-item');
            if (!portfolioItem) return;

            activeIndex = parseInt(portfolioItem.getAttribute('data-index'));
            openLightbox(activeIndex);
        });
    }

    function openLightbox(index) {
        const item = filteredItems[index];
        if (!item) return;

        lightboxImg.src = `Images/${item.img}`;
        lightboxTitle.textContent = item.title;
        lightboxCategory.textContent = getCategoryLabel(item.category);
        
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden'; // Lock background scroll
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            lightboxImg.src = '';
        }, 300);
    }

    function navigateLightbox(dir) {
        activeIndex = (activeIndex + dir + filteredItems.length) % filteredItems.length;
        const item = filteredItems[activeIndex];
        if (!item) return;

        lightboxImg.style.opacity = 0;
        setTimeout(() => {
            lightboxImg.src = `Images/${item.img}`;
            lightboxTitle.textContent = item.title;
            lightboxCategory.textContent = getCategoryLabel(item.category);
            lightboxImg.style.opacity = 1;
        }, 150);
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => navigateLightbox(1));
    
    // Close on click outside content
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }

    // Keyboard support
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });

    /* ==========================================================================
       8. TESTIMONIALS SLIDER
       ========================================================================== */
    const testSlides = document.querySelectorAll('.testimonial-slide');
    const testPrevBtn = document.getElementById('testPrev');
    const testNextBtn = document.getElementById('testNext');
    const testDotsContainer = document.getElementById('testDots');
    
    let currentTestSlide = 0;
    const testSlideCount = testSlides.length;
    let testTimer;

    // Generate Dots
    if (testDotsContainer) {
        for (let i = 0; i < testSlideCount; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToTestSlide(i));
            testDotsContainer.appendChild(dot);
        }
    }

    const testDots = document.querySelectorAll('#testDots .dot');

    function updateTestSlidePosition() {
        testSlides.forEach((slide, index) => {
            slide.classList.remove('active');
            if (testDots[index]) testDots[index].classList.remove('active');
        });
        testSlides[currentTestSlide].classList.add('active');
        if (testDots[currentTestSlide]) testDots[currentTestSlide].classList.add('active');
    }

    function goToTestSlide(n) {
        currentTestSlide = (n + testSlideCount) % testSlideCount;
        updateTestSlidePosition();
        resetTestTimer();
    }

    function nextTestSlide() {
        goToTestSlide(currentTestSlide + 1);
    }

    function prevTestSlide() {
        goToTestSlide(currentTestSlide - 1);
    }

    function resetTestTimer() {
        clearInterval(testTimer);
        testTimer = setInterval(nextTestSlide, 8000); // 8s testimonial cycle
    }

    if (testNextBtn && testPrevBtn) {
        testNextBtn.addEventListener('click', nextTestSlide);
        testPrevBtn.addEventListener('click', prevTestSlide);
        resetTestTimer();
    }

    /* ==========================================================================
       9. INTERSECTION OBSERVER FOR SCROLL REVEAL
       ========================================================================== */
    function setupScrollReveal() {
        const revealElements = document.querySelectorAll('.scroll-reveal');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Stop observing once animation has played
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        revealElements.forEach(el => observer.observe(el));
    }

    setupScrollReveal();

});
