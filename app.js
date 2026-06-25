document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Mobile Navigation Menu
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const navMenu = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    /* ==========================================================================
       Counselling Modal Controllers
       ========================================================================== */
    const modal = document.getElementById('counselling-modal');
    const openModalBtns = [
        document.getElementById('talk-counsellor-nav'),
        document.getElementById('talk-counsellor-hero')
    ];
    const closeModalBtn = document.getElementById('modal-close-trigger');

    openModalBtns.forEach(btn => {
        if (btn) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
            });
        }
    });

    if (closeModalBtn && modal) {
        closeModalBtn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.remove('active');
        });

        // Close modal when clicking outside content
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    }

    /* ==========================================================================
       FAQ Accordion toggling
       ========================================================================== */
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const faqAnswer = question.nextElementSibling;
            const isOpen = faqItem.classList.contains('active');

            // Close all FAQ items first
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-answer').style.maxHeight = null;
                item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
            });

            // If it wasn't open, open it
            if (!isOpen) {
                faqItem.classList.add('active');
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
                question.setAttribute('aria-expanded', 'true');
            }
        });
    });

    /* ==========================================================================
       Main Enrollment Form Submission & Validation
       ========================================================================== */
    const enrollFormMain = document.getElementById('enrollment-form-main');
    const formMainSuccess = document.getElementById('form-c-success');

    if (enrollFormMain) {
        enrollFormMain.addEventListener('submit', (e) => {
            e.preventDefault();

            // Inputs
            const nameInput = document.getElementById('c-name');
            const emailInput = document.getElementById('c-email');
            const phoneInput = document.getElementById('c-phone');
            const trackSelect = document.getElementById('c-track');

            let isValid = true;

            // Name validation
            if (nameInput.value.trim() === '') {
                showError(nameInput);
                isValid = false;
            } else {
                clearError(nameInput);
            }

            // Email validation
            if (!validateEmail(emailInput.value)) {
                showError(emailInput);
                isValid = false;
            } else {
                clearError(emailInput);
            }

            // Phone validation (10 digits check)
            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phoneInput.value.trim())) {
                showError(phoneInput);
                isValid = false;
            } else {
                clearError(phoneInput);
            }

            // Track validation
            if (trackSelect.value === '') {
                showError(trackSelect);
                isValid = false;
            } else {
                clearError(trackSelect);
            }

            if (isValid) {
                const submitBtn = document.getElementById('form-c-submit');
                submitBtn.disabled = true;
                submitBtn.innerText = 'Submitting Details...';

                // Mock API callback submit trigger
                setTimeout(() => {
                    enrollFormMain.style.display = 'none';
                    formMainSuccess.style.display = 'flex';
                    
                    submitBtn.disabled = false;
                    submitBtn.innerText = 'Request Callback';
                    
                    console.log('Main callback request details:', {
                        name: nameInput.value,
                        email: emailInput.value,
                        phone: phoneInput.value,
                        track: trackSelect.value
                    });
                }, 1200);
            }
        });
    }

    /* ==========================================================================
       Modal Counselling Form Submission & Validation
       ========================================================================== */
    const modalForm = document.getElementById('modal-enroll-form');
    const modalSuccess = document.getElementById('modal-success-msg');

    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('m-name');
            const phoneInput = document.getElementById('m-phone');
            const trackSelect = document.getElementById('m-track');

            let isValid = true;

            if (nameInput.value.trim() === '') {
                showError(nameInput);
                isValid = false;
            } else {
                clearError(nameInput);
            }

            const phoneRegex = /^[0-9]{10}$/;
            if (!phoneRegex.test(phoneInput.value.trim())) {
                showError(phoneInput);
                isValid = false;
            } else {
                clearError(phoneInput);
            }

            if (trackSelect.value === '') {
                showError(trackSelect);
                isValid = false;
            } else {
                clearError(trackSelect);
            }

            if (isValid) {
                const submitBtn = modalForm.querySelector('button[type="submit"]');
                submitBtn.disabled = true;
                submitBtn.innerText = 'Sending Details...';

                setTimeout(() => {
                    modalForm.style.display = 'none';
                    modalSuccess.style.display = 'block';

                    submitBtn.disabled = false;
                    submitBtn.innerText = 'Submit Details';

                    console.log('Modal counseling request details:', {
                        name: nameInput.value,
                        phone: phoneInput.value,
                        track: trackSelect.value
                    });

                    // Hide modal shortly after success
                    setTimeout(() => {
                        modal.classList.remove('active');
                        // Reset modal forms after hiding
                        setTimeout(() => {
                            modalForm.reset();
                            modalForm.style.display = 'block';
                            modalSuccess.style.display = 'none';
                        }, 500);
                    }, 2000);
                }, 1200);
            }
        });
    }

    // Helper validation functions
    function showError(inputElement) {
        const group = inputElement.parentElement;
        group.classList.add('has-error');
    }

    function clearError(inputElement) {
        const group = inputElement.parentElement;
        group.classList.remove('has-error');
    }

    function validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.toLowerCase());
    }
});

/* ==========================================================================
   Global Helper Functions
   ========================================================================== */

/**
 * Prefills the course selection dropdown, scrolls down to the callback form,
 * and flashes the border of the target form card to grab user attention.
 * @param {string} trackVal - 'digital-marketing' or 'video-editing'
 */
window.selectFormTrack = function(trackVal) {
    const trackSelect = document.getElementById('c-track');
    const formCard = document.querySelector('.form-card-container');
    
    if (trackSelect) {
        trackSelect.value = trackVal;
    }
    
    // Smooth scroll down to form anchor
    const anchor = document.getElementById('enroll-form-anchor');
    if (anchor) {
        anchor.scrollIntoView({ behavior: 'smooth' });
    }

    // Flash/pulse animation on the form card to highlight focus
    if (formCard) {
        setTimeout(() => {
            formCard.style.borderColor = 'var(--primary)';
            formCard.style.boxShadow = '0 0 25px rgba(255, 204, 0, 0.3)';
            
            setTimeout(() => {
                formCard.style.borderColor = '';
                formCard.style.boxShadow = '';
            }, 1000);
        }, 800);
    }
};
