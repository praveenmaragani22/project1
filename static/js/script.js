/* --------------------------------------------------
   NAIDU GARI KUNDA BIRYANI - PREMIUM INTERACTIONS
   -------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. Navigation & Mobile Drawer Menu
    // ==========================================
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobile-nav-toggle');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const mobileLinks = document.querySelectorAll('.mobile-nav-link');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky glassmorphism header on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle click
    if (mobileToggle && mobileMenuOverlay) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('open');
            mobileMenuOverlay.classList.toggle('open');
            document.body.style.overflow = mobileMenuOverlay.classList.contains('open') ? 'hidden' : '';
        });
    }

    // Close mobile menu on clicking any navigation link
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('open');
            mobileMenuOverlay.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // Active link highlighting on scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 200; // Offset for header height

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });


    // ==========================================
    // 2. Menu Category Filtering
    // ==========================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuCards = document.querySelectorAll('.menu-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active class on buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            menuCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Add fade out effect
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    if (filterValue === 'all' || category === filterValue) {
                        card.classList.remove('hidden');
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        card.classList.add('hidden');
                    }
                }, 200);
            });
        });
    });


    // ==========================================
    // 3. Testimonials Slider Carousel
    // ==========================================
    const slider = document.getElementById('testimonial-slider');
    const cards = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');
    const dotsContainer = document.getElementById('slider-dots');
    
    let currentIndex = 0;
    const cardCount = cards.length;
    let autoPlayInterval;

    if (slider && cardCount > 0) {
        // Create indicator dots dynamically
        for (let i = 0; i < cardCount; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (i === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }

        const dots = document.querySelectorAll('.dot');

        const updateDots = () => {
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
            });
        };

        const goToSlide = (index) => {
            currentIndex = index;
            // Bound index
            if (currentIndex < 0) currentIndex = cardCount - 1;
            if (currentIndex >= cardCount) currentIndex = 0;
            
            slider.style.transform = `translateX(-${currentIndex * 100}%)`;
            updateDots();
        };

        const nextSlide = () => {
            goToSlide(currentIndex + 1);
        };

        const prevSlide = () => {
            goToSlide(currentIndex - 1);
        };

        // Navigation button listeners
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });
        
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoPlay();
        });

        // AutoPlay functionality
        const startAutoPlay = () => {
            autoPlayInterval = setInterval(nextSlide, 5000);
        };

        const resetAutoPlay = () => {
            clearInterval(autoPlayInterval);
            startAutoPlay();
        };

        startAutoPlay();

        // Pause autoplay on mouse hover
        const sliderWrapper = document.querySelector('.testimonial-slider-wrapper');
        sliderWrapper.addEventListener('mouseenter', () => clearInterval(autoPlayInterval));
        sliderWrapper.addEventListener('mouseleave', startAutoPlay);
    }


    // ==========================================
    // 4. Photo Gallery Lightbox Modal
    // ==========================================
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxClose = document.getElementById('lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');

    let activeGalleryIndex = 0;

    const openLightbox = (index) => {
        activeGalleryIndex = index;
        const item = galleryItems[index];
        const src = item.getAttribute('data-src');
        const title = item.getAttribute('data-title');

        lightboxImg.src = src;
        lightboxTitle.textContent = title;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        lightbox.classList.remove('open');
        document.body.style.overflow = '';
    };

    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            openLightbox(index);
        });
    });

    if (lightboxClose) {
        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
    }

    if (lightboxNext) {
        lightboxNext.addEventListener('click', () => {
            let nextIndex = activeGalleryIndex + 1;
            if (nextIndex >= galleryItems.length) nextIndex = 0;
            openLightbox(nextIndex);
        });
    }

    if (lightboxPrev) {
        lightboxPrev.addEventListener('click', () => {
            let prevIndex = activeGalleryIndex - 1;
            if (prevIndex < 0) prevIndex = galleryItems.length - 1;
            openLightbox(prevIndex);
        });
    }

    // Keyboard navigation for lightbox
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight' && lightboxNext) lightboxNext.click();
        if (e.key === 'ArrowLeft' && lightboxPrev) lightboxPrev.click();
    });


    // ==========================================
    // 5. Reservation Form Handler
    // ==========================================
    const resForm = document.getElementById('reservation-form');
    const btnSubmit = document.getElementById('btn-submit-booking');
    const btnText = btnSubmit ? btnSubmit.querySelector('.btn-text') : null;
    const btnSpinner = btnSubmit ? btnSubmit.querySelector('.btn-spinner') : null;

    const statusModal = document.getElementById('status-modal');
    const statusModalClose = document.getElementById('status-modal-close');
    const statusOkBtn = document.getElementById('status-ok-btn');
    const statusTitle = document.getElementById('status-title');
    const statusMessage = document.getElementById('status-message');
    const statusIcon = document.getElementById('status-icon');

    // Set minimum date to today in date input
    const dateInput = document.getElementById('date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }

    if (resForm) {
        resForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Form data retrieval
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const date = document.getElementById('date').value;
            const time = document.getElementById('time').value;
            const guests = document.getElementById('guests').value;

            // Simple Phone Validation
            const phoneRegex = /^[6-9]\d{9}$/;
            if (!phoneRegex.test(phone)) {
                showBookingStatus(
                    "Validation Error", 
                    "Please enter a valid 10-digit mobile number starting with 6-9.", 
                    false
                );
                return;
            }

            // Spinner on submit
            btnText.classList.add('hidden');
            btnSpinner.classList.remove('hidden');
            btnSubmit.disabled = true;

            try {
                const response = await fetch('/api/reserve', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, phone, date, time, guests })
                });

                const result = await response.json();

                btnText.classList.remove('hidden');
                btnSpinner.classList.add('hidden');
                btnSubmit.disabled = false;

                if (response.status === 200) {
                    // Success
                    showBookingStatus(
                        "Reservation Confirmed!", 
                        result.message, 
                        true,
                        { id: result.booking_id, name, date, time, guests }
                    );
                    resForm.reset();
                } else {
                    // Error response from server
                    showBookingStatus("Reservation Failed", result.message, false);
                }

            } catch (err) {
                btnText.classList.remove('hidden');
                btnSpinner.classList.add('hidden');
                btnSubmit.disabled = false;
                
                showBookingStatus(
                    "Network Error", 
                    "Unable to contact the booking server. Please check your internet connection and try again.", 
                    false
                );
            }
        });
    }

    // Modal display function
    const showBookingStatus = (title, message, isSuccess, details = null) => {
        statusTitle.textContent = title;
        statusMessage.textContent = message;

        const summaryBox = document.getElementById('booking-summary-box');

        if (isSuccess && details) {
            statusIcon.className = "status-icon success";
            statusIcon.innerHTML = '<i class="fa-solid fa-circle-check" style="color: var(--gold-primary);"></i>';
            summaryBox.classList.remove('hidden');

            document.getElementById('sum-id').textContent = details.id;
            document.getElementById('sum-name').textContent = details.name;
            document.getElementById('sum-datetime').textContent = `${details.date} @ ${details.time}`;
            document.getElementById('sum-guests').textContent = `${details.guests} ${details.guests == 1 ? 'Guest' : 'Guests'}`;
        } else {
            statusIcon.className = "status-icon error";
            statusIcon.innerHTML = '<i class="fa-solid fa-circle-xmark" style="color: var(--orange-primary);"></i>';
            summaryBox.classList.add('hidden');
        }

        statusModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    // Modal closing logic
    const closeStatusModal = () => {
        statusModal.classList.remove('open');
        document.body.style.overflow = '';
    };

    if (statusModalClose) statusModalClose.addEventListener('click', closeStatusModal);
    if (statusOkBtn) statusOkBtn.addEventListener('click', closeStatusModal);
    if (statusModal) {
        statusModal.addEventListener('click', (e) => {
            if (e.target === statusModal) closeStatusModal();
        });
    }


    // ==========================================
    // 6. Quick View Dish Detail Modal
    // ==========================================
    const dishModal = document.getElementById('dish-modal');
    const dishModalClose = document.getElementById('dish-modal-close');
    const dishDetailContent = document.getElementById('dish-detail-content');

    const openDishQuickView = (card) => {
        const title = card.querySelector('.menu-card-title').textContent;
        const price = card.querySelector('.menu-card-price').textContent;
        const desc = card.querySelector('.menu-card-desc').textContent;
        const img = card.querySelector('.menu-card-img').src;
        const badge = card.querySelector('.menu-card-badge').textContent;
        const rating = card.querySelector('.menu-card-rating').innerHTML;
        const spicy = card.querySelector('.menu-card-spicy').innerHTML;

        dishDetailContent.innerHTML = `
            <div class="dish-detail-img-wrapper">
                <img src="${img}" alt="${title}" class="dish-detail-img">
            </div>
            <div class="dish-detail-info">
                <div class="dish-detail-badge">${badge}</div>
                <h3 class="dish-detail-title">${title}</h3>
                <div class="dish-detail-price">${price}</div>
                <p class="dish-detail-desc">${desc}</p>
                <div class="dish-detail-meta">
                    <div class="menu-card-rating">${rating}</div>
                    <div class="menu-card-spicy">${spicy}</div>
                </div>
                <div class="margin-top-md">
                    <a href="#reservation" class="btn btn-gold btn-sm" id="quick-book-dish-btn">Book Table to Taste</a>
                </div>
            </div>
        `;

        dishModal.classList.add('open');
        document.body.style.overflow = 'hidden';

        // Add booking scroll helper to the button inside modal
        document.getElementById('quick-book-dish-btn').addEventListener('click', () => {
            closeDishModal();
        });
    };

    const closeDishModal = () => {
        dishModal.classList.remove('open');
        document.body.style.overflow = '';
    };

    menuCards.forEach(card => {
        const btnView = card.querySelector('.view-details');
        if (btnView) {
            btnView.addEventListener('click', () => {
                openDishQuickView(card);
            });
        }
    });

    if (dishModalClose) dishModalClose.addEventListener('click', closeDishModal);
    if (dishModal) {
        dishModal.addEventListener('click', (e) => {
            if (e.target === dishModal) closeDishModal();
        });
    }


    // ==========================================
    // 7. Order Online Partners Dialog Modal
    // ==========================================
    const orderBtn = document.getElementById('order-online-btn');
    const orderModal = document.getElementById('order-modal');
    const orderModalClose = document.getElementById('order-modal-close');

    const openOrderModal = () => {
        orderModal.classList.add('open');
        document.body.style.overflow = 'hidden';
    };

    const closeOrderModal = () => {
        orderModal.classList.remove('open');
        document.body.style.overflow = '';
    };

    if (orderBtn) orderBtn.addEventListener('click', openOrderModal);
    if (orderModalClose) orderModalClose.addEventListener('click', closeOrderModal);
    if (orderModal) {
        orderModal.addEventListener('click', (e) => {
            if (e.target === orderModal) closeOrderModal();
        });
    }


    // ==========================================
    // 8. Scroll Reveal Observer
    // ==========================================
    const revealItems = document.querySelectorAll('.reveal-item');
    
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Unobserve once revealed to save performance
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px' // Trigger slightly before it enters fully
    });

    revealItems.forEach(item => {
        revealOnScroll.observe(item);
    });


    // ==========================================
    // 9. Scroll To Top Button
    // ==========================================
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

});
