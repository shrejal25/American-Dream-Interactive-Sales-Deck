/* ==========================================================================
   AMERICAN DREAM SALES PLATFORM - JAVASCRIPT CONTROLLER
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ----------------------------------------------------
    // 1. STATE & CONSTANTS
    // ----------------------------------------------------
    let currentSlide = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const navLinks = document.querySelectorAll('.nav-link');
    const presentation = document.getElementById('presentation');
    let isAnimating = false;
    const animationDuration = 1000; // ms

    // ----------------------------------------------------
    // 2. SLIDE NAVIGATION ENGINE
    // ----------------------------------------------------
    function goToSlide(index) {
        if (index < 0 || index >= slides.length) return;
        if (isAnimating) return;

        isAnimating = true;
        setTimeout(() => { isAnimating = false; }, animationDuration);

        // Remove active states from previous slide
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        navLinks[currentSlide].classList.remove('active');

        // Update active index
        currentSlide = index;

        // Add active states to new slide
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        navLinks[currentSlide].classList.add('active');

        // Trigger slide-specific animations or actions
        handleSlideActivation(currentSlide);
    }

    function handleSlideActivation(index) {
        // Trigger Counter Animation on Slide 2 (index 1)
        if (index === 1) {
            animateCounters();
        }
        
        // Pause/play main video on Slide 1 to optimize performance
        const mainVideo = document.getElementById('bg-video');
        if (mainVideo) {
            if (index === 0) {
                mainVideo.play().catch(() => {});
            } else {
                mainVideo.pause();
            }
        }
    }

    // Initialize first slide controls
    const enterDeckBtn = document.getElementById('enter-deck-btn');
    if (enterDeckBtn) {
        enterDeckBtn.addEventListener('click', () => goToSlide(1));
    }

    // Progress dot listeners
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const slideIndex = parseInt(dot.getAttribute('data-slide'));
            goToSlide(slideIndex);
        });
    });

    // Sidebar navigation listeners
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const slideIndex = parseInt(link.getAttribute('data-slide'));
            goToSlide(slideIndex);
            closeSidebarMenu();
        });
    });

    // Keyboard controls
    window.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            goToSlide(currentSlide + 1);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
            e.preventDefault();
            goToSlide(currentSlide - 1);
        } else if (e.key === 'PageDown') {
            goToSlide(currentSlide + 1);
        } else if (e.key === 'PageUp') {
            goToSlide(currentSlide - 1);
        }
    });

    // Wheel event (Debounced and only on desktop screens)
    window.addEventListener('wheel', (e) => {
        if (window.innerWidth > 992) {
            if (e.deltaY > 40) {
                goToSlide(currentSlide + 1);
            } else if (e.deltaY < -40) {
                goToSlide(currentSlide - 1);
            }
        }
    }, { passive: true });

    // Touch Swipe Controls
    let touchStartY = 0;
    window.addEventListener('touchstart', (e) => {
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    window.addEventListener('touchend', (e) => {
        const touchEndY = e.changedTouches[0].screenY;
        if (window.innerWidth > 992) {
            if (touchStartY - touchEndY > 80) { // Swipe up -> next slide
                goToSlide(currentSlide + 1);
            } else if (touchEndY - touchStartY > 80) { // Swipe down -> prev slide
                goToSlide(currentSlide - 1);
            }
        }
    }, { passive: true });


    // ----------------------------------------------------
    // 3. SLIDE 2: DEMOGRAPHIC MAP INTERACTION
    // ----------------------------------------------------
    const radiusData = {
        "15": {
            population: "1.2M+",
            income: "$112,000",
            spend: "Premium Lifestyle & Fashion"
        },
        "30": {
            population: "4.8M+",
            income: "$106,000",
            spend: "Experiential, Dining & Family"
        },
        "45": {
            population: "12.5M+",
            income: "$102,000",
            spend: "Global Tourism & Entertainment"
        }
    };

    const radiusButtons = document.querySelectorAll('.radius-btn');
    const mapRings = document.querySelectorAll('.map-ring');
    const popValue = document.getElementById('pop-value');
    const incomeValue = document.getElementById('income-value');
    const spendValue = document.getElementById('spend-value');

    function updateDemographics(radius) {
        // Update Buttons
        radiusButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-radius') === radius);
        });

        // Update Map Rings
        mapRings.forEach(ring => {
            ring.classList.toggle('active', ring.getAttribute('data-radius') === radius);
        });

        // Update Text Panel
        if (radiusData[radius]) {
            popValue.innerText = radiusData[radius].population;
            incomeValue.innerText = radiusData[radius].income;
            spendValue.innerText = radiusData[radius].spend;
        }
    }

    radiusButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const radius = btn.getAttribute('data-radius');
            updateDemographics(radius);
        });
    });

    mapRings.forEach(ring => {
        ring.addEventListener('click', () => {
            const radius = ring.getAttribute('data-radius');
            updateDemographics(radius);
        });
    });


    // ----------------------------------------------------
    // 4. SLIDE 2: METRICS COUNT TICKER
    // ----------------------------------------------------
    function animateCounters() {
        const counters = document.querySelectorAll('.metric-num');
        counters.forEach(counter => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const isDecimal = target % 1 !== 0;
            let currentVal = 0;
            const duration = 1200; // ms
            const frameRate = 1000 / 60; // 60 fps
            const totalFrames = duration / frameRate;
            const increment = target / totalFrames;
            
            let frame = 0;
            const timer = setInterval(() => {
                frame++;
                currentVal += increment;
                if (frame >= totalFrames) {
                    clearInterval(timer);
                    counter.innerText = target;
                } else {
                    counter.innerText = isDecimal ? currentVal.toFixed(1) : Math.floor(currentVal);
                }
            }, frameRate);
        });
    }


    // ----------------------------------------------------
    // 5. SLIDE 5: WORLD-CLASS ATTRACTIONS TABS
    // ----------------------------------------------------
    const attractionTabs = document.querySelectorAll('.attraction-tab');
    const attractionImg = document.getElementById('attraction-img');
    const attractionsBg = document.getElementById('attractions-bg');
    const attractionDescr = document.getElementById('attraction-descr');
    const attStat1Val = document.getElementById('att-stat-1-val');
    const attStat1Lbl = document.getElementById('att-stat-1-lbl');
    const attStat2Val = document.getElementById('att-stat-2-val');
    const attStat2Lbl = document.getElementById('att-stat-2-lbl');

    const attractionData = {
        waterpark: {
            title: "DreamWorks Water Park",
            descr: "Featuring a 1.5-acre wave pool, luxury poolside cabanas designed by Jonathan Adler, and record-breaking slides, all under a tropical 81°F glass dome.",
            stat1Val: "1.5 Acres",
            stat1Lbl: "Wave Pool Size",
            stat2Val: "81°F",
            stat2Lbl: "Year-Round Climate",
            img: "assets/dreamworks_waterpark.png"
        },
        themepark: {
            title: "Nickelodeon Universe",
            descr: "Western Hemisphere's largest indoor theme park. Features over 35 rides, including the world's steepest rollercoaster (The Shellraiser) and iconic character meet-and-greets.",
            stat1Val: "35+ Rides",
            stat1Lbl: "Attractions Count",
            stat2Val: "121.5 Ft",
            stat2Lbl: "Steepest Drop",
            img: "assets/nickelodeon_universe.png"
        },
        bigsnow: {
            title: "Big SNOW Resort",
            descr: "North America's only year-round indoor real-snow ski resort. Perfect ski slopes, a 4-story chairlift, snow play areas, and professional lessons for all skill levels.",
            stat1Val: "180K Sq Ft",
            stat1Lbl: "Total Snowy Area",
            stat2Val: "28°F",
            stat2Lbl: "Constant Temp",
            img: "assets/big_snow.png"
        }
    };

    attractionTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Update Active Tab Class
            attractionTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const key = tab.getAttribute('data-attraction');
            const data = attractionData[key];

            if (data) {
                // Fade effect on image
                attractionImg.classList.remove('fade-in-img');
                void attractionImg.offsetWidth; // Trigger reflow
                attractionImg.src = data.img;
                attractionImg.classList.add('fade-in-img');

                // Update blurred background
                attractionsBg.style.backgroundImage = `url('${data.img}')`;

                // Update text content
                attractionDescr.innerText = data.descr;
                attStat1Val.innerText = data.stat1Val;
                attStat1Lbl.innerText = data.stat1Lbl;
                attStat2Val.innerText = data.stat2Val;
                attStat2Lbl.innerText = data.stat2Lbl;
            }
        });
    });


    // ----------------------------------------------------
    // 6. AUDIO SYSTEM CONTROLS
    // ----------------------------------------------------
    const audio = document.getElementById('ambient-audio');
    const audioBtn = document.getElementById('audio-toggle');
    let isPlaying = false;

    if (audio && audioBtn) {
        audioBtn.addEventListener('click', () => {
            if (isPlaying) {
                audio.pause();
                audioBtn.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
                audioBtn.setAttribute('aria-label', 'Unmute Background Music');
            } else {
                // Browsers block autoplay audio; play on user action
                audio.volume = 0.25; // Keep it low and atmospheric
                audio.play().catch(e => console.log("Audio play blocked: ", e));
                audioBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
                audioBtn.setAttribute('aria-label', 'Mute Background Music');
            }
            isPlaying = !isPlaying;
        });
    }


    // ----------------------------------------------------
    // 7. SIDEBAR MENU CONTROLS
    // ----------------------------------------------------
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    const closeSidebar = document.getElementById('close-sidebar');

    function openSidebarMenu() {
        if (sidebar) sidebar.classList.add('active');
    }

    function closeSidebarMenu() {
        if (sidebar) sidebar.classList.remove('active');
    }

    if (menuToggle) menuToggle.addEventListener('click', openSidebarMenu);
    if (closeSidebar) closeSidebar.addEventListener('click', closeSidebarMenu);


    // ----------------------------------------------------
    // 8. DYNAMIC SUB-MODULE MODALS
    // ----------------------------------------------------
    const modalLeasing = document.getElementById('modal-leasing');
    const modalSponsorship = document.getElementById('modal-sponsorship');
    const modalEvents = document.getElementById('modal-events');
    const modalCloseButtons = document.querySelectorAll('.modal-close-btn');

    // General Open Function
    function openModal(modalId) {
        const modal = document.getElementById(`modal-${modalId}`);
        if (modal) {
            modal.classList.add('active');
            // Mute background audio if needed, or decrease volume
            if (audio && isPlaying) {
                audio.volume = 0.08;
            }
        }
    }

    // General Close Function
    function closeModal() {
        document.querySelectorAll('.modal-overlay').forEach(modal => {
            modal.classList.remove('active');
        });
        // Reset forms inside modals
        document.querySelectorAll('form').forEach(form => {
            form.style.display = 'flex';
            form.reset();
        });
        document.querySelectorAll('.form-success-message').forEach(msg => {
            msg.style.display = 'none';
        });

        // Restore audio volume
        if (audio && isPlaying) {
            audio.volume = 0.25;
        }
    }

    modalCloseButtons.forEach(btn => btn.addEventListener('click', closeModal));
    
    // Close modal on background click
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                closeModal();
            }
        });
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Quick Action CTA Buttons
    const quickActionBtns = document.querySelectorAll('.quick-action-btn');
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-action');
            closeSidebarMenu();
            openModal(action);
            
            // If action is leasing and path exists, switch leasing tab
            const path = btn.getAttribute('data-path');
            if (action === 'leasing' && path) {
                switchLeasingPath(path);
            }
        });
    });


    // ----------------------------------------------------
    // 9. MODAL: DYNAMIC LEASING PATHS SELECTOR
    // ----------------------------------------------------
    const leasingTabButtons = document.querySelectorAll('.leasing-tab-btn');
    const fpVisualMap = document.querySelector('.floorplan-visual-map');

    const leasingData = {
        luxury: {
            title: "Luxury Avenue Leasing",
            descr: "High-fashion storefronts in 'The Collections' adjacent to Saks Fifth Avenue, Gucci, and Hermès. Dedicated elite demographic positioning.",
            ceilings: "18-22 Ft",
            footprint: "1,500 SF",
            traffic: "Affluent / VIP",
            zoneHTML: `
                <div class="fp-zone fp-luxury active">luxury zone (available)</div>
                <div class="fp-zone fp-anchor">saks fifth ave</div>
                <div class="fp-zone fp-leased">hermès</div>
            `
        },
        retail: {
            title: "Inline Flagships",
            descr: "Premium anchor-adjacent retail storefronts with massive visual fronts and heavy general consumer traffic channels.",
            ceilings: "14-16 Ft",
            footprint: "3,000 SF",
            traffic: "High Volume",
            zoneHTML: `
                <div class="fp-zone fp-anchor">Nickelodeon Entrance</div>
                <div class="fp-zone fp-luxury active">CORRIDOR B (AVAILABLE)</div>
                <div class="fp-zone fp-leased">Zara Flagship</div>
            `
        },
        dining: {
            title: "Food & Beverage Flagships",
            descr: "Fully vented, commercial-kitchen ready footprints located in high-dwell dining courtyards and transition walkways.",
            ceilings: "16-18 Ft",
            footprint: "2,000 SF",
            traffic: "High Dwell / Peak",
            zoneHTML: `
                <div class="fp-zone fp-leased">Food Court A</div>
                <div class="fp-zone fp-luxury active">VENTED HUB C (AVAILABLE)</div>
                <div class="fp-zone fp-anchor">Carlo's Bakery</div>
            `
        },
        popup: {
            title: "Pop-Up & Experiential Activations",
            descr: "High-flexibility kiosks, central court pop-ups, and short-term incubator spaces ideal for DTC testing and brand activations.",
            ceilings: "Open Atrium",
            footprint: "150 SF",
            traffic: "Maximum Visibility",
            zoneHTML: `
                <div class="fp-zone fp-anchor">Grand Court Centre</div>
                <div class="fp-zone fp-luxury active">KIOSK 4 (AVAILABLE)</div>
                <div class="fp-zone fp-leased">Central Stage</div>
            `
        }
    };

    function switchLeasingPath(key) {
        leasingTabButtons.forEach(btn => {
            btn.classList.toggle('active', btn.getAttribute('data-leasing-path') === key);
        });

        const data = leasingData[key];
        if (data) {
            document.getElementById('leasing-title').innerText = data.title;
            document.getElementById('leasing-descr').innerText = data.descr;
            document.getElementById('spec-ceilings').innerText = data.ceilings;
            document.getElementById('spec-footprint').innerText = data.footprint;
            document.getElementById('spec-traffic').innerText = data.traffic;
            if (fpVisualMap) fpVisualMap.innerHTML = data.zoneHTML;
        }
    }

    leasingTabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-leasing-path');
            switchLeasingPath(key);
        });
    });


    // ----------------------------------------------------
    // 10. MODAL: DYNAMIC INTERACTIVE FORM HANDLERS
    // ----------------------------------------------------
    function setupFormSubmission(formId, successMsgSelector) {
        const form = document.getElementById(formId);
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Disable button to show loading
                const submitBtn = form.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerText;
                submitBtn.disabled = true;
                submitBtn.innerText = "Processing proposal...";

                // Simulate high-end commercial API submission
                setTimeout(() => {
                    form.style.display = 'none';
                    const successMsg = form.parentElement.querySelector(successMsgSelector);
                    if (successMsg) successMsg.style.display = 'flex';
                    
                    // Reset submit button state
                    submitBtn.disabled = false;
                    submitBtn.innerText = originalText;
                }, 1500);
            });
        }
    }

    setupFormSubmission('leasing-inquiry-form', '.form-success-message');
    setupFormSubmission('sponsorship-form', '.form-success-message');
    setupFormSubmission('booking-form', '.form-success-message');

});
