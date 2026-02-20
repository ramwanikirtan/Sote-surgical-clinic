/* ===================================
   SOTE Sebészeti Klinika - Script JS
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all modules
    initLanguageSwitcher();
    initNavbar();
    initSmoothScroll();
    initScrollspy();
    initRevealAnimations();
    initAccordions();
    initBookingForm();
    initCustomCursor();
    initWhatsAppLink();
});

/* ===================================
   1. LANGUAGE SWITCHER
   =================================== */
function initLanguageSwitcher() {
    const langToggle = document.getElementById('langToggle');
    const storageKey = 'sote-lang';
    
    // Get saved language or default to Hungarian
    let currentLang = localStorage.getItem(storageKey) || 'hu';
    
    // Apply saved language on load
    applyLanguage(currentLang);
    
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'hu' ? 'en' : 'hu';
            localStorage.setItem(storageKey, currentLang);
            applyLanguage(currentLang);
        });
    }
    
    function applyLanguage(lang) {
        // Update all bilingual elements
        const bilingualElements = document.querySelectorAll('[data-hu][data-en]');
        bilingualElements.forEach(el => {
            const text = el.getAttribute(`data-${lang}`);
            if (text) {
                el.textContent = text;
            }
        });
        
        // Update select options
        const selectOptions = document.querySelectorAll('option[data-hu][data-en]');
        selectOptions.forEach(option => {
            const text = option.getAttribute(`data-${lang}`);
            if (text) {
                option.textContent = text;
            }
        });
        
        // Update textarea placeholders
        const textareas = document.querySelectorAll('textarea[data-placeholder-hu][data-placeholder-en]');
        textareas.forEach(textarea => {
            const placeholder = textarea.getAttribute(`data-placeholder-${lang}`);
            if (placeholder) {
                textarea.placeholder = placeholder;
            }
        });
        
        // Update toggle button
        if (langToggle) {
            const flag = langToggle.querySelector('.lang-flag');
            const text = langToggle.querySelector('.lang-text');
            if (lang === 'hu') {
                flag.textContent = '🇬🇧';
                text.textContent = 'EN';
            } else {
                flag.textContent = '🇭🇺';
                text.textContent = 'HU';
            }
        }
        
        // Update document lang attribute
        document.documentElement.lang = lang;
        
        // Update WhatsApp link with current language
        updateWhatsAppLink(lang);
    }
}

/* ===================================
   2. NAVBAR
   =================================== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link');
    
    // Scroll behavior
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        
        // Add/remove scrolled class
        if (currentScroll > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }, { passive: true });
    
    // Hamburger toggle
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            const isOpen = hamburger.classList.toggle('open');
            navLinks.classList.toggle('open');
            hamburger.setAttribute('aria-expanded', isOpen);
        });
        
        // Close menu on link click
        navLinkItems.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('open');
                navLinks.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });
        
        // Close menu on outside click
        document.addEventListener('click', (e) => {
            if (!navbar.contains(e.target) && navLinks.classList.contains('open')) {
                hamburger.classList.remove('open');
                navLinks.classList.remove('open');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    }
}

/* ===================================
   3. SMOOTH SCROLL
   =================================== */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    const navbarHeight = 80;
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/* ===================================
   4. SCROLLSPY
   =================================== */
function initScrollspy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

/* ===================================
   5. REVEAL ANIMATIONS
   =================================== */
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    if (revealElements.length === 0) return;
    
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -60px 0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    revealElements.forEach(element => {
        observer.observe(element);
    });
}

/* ===================================
   6. ACCORDIONS (Services + FAQ)
   =================================== */
function initAccordions() {
    // Services accordion
    initAccordionGroup('.service-toggle', '.service-content');
    
    // FAQ accordion
    initAccordionGroup('.faq-toggle', '.faq-content');
}

function initAccordionGroup(toggleSelector, contentSelector) {
    const toggles = document.querySelectorAll(toggleSelector);
    
    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
            const content = toggle.nextElementSibling;
            
            // Close all other accordions in this group
            toggles.forEach(otherToggle => {
                if (otherToggle !== toggle) {
                    otherToggle.setAttribute('aria-expanded', 'false');
                    const otherContent = otherToggle.nextElementSibling;
                    if (otherContent) {
                        otherContent.style.maxHeight = '0';
                    }
                }
            });
            
            // Toggle current accordion
            if (isExpanded) {
                toggle.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = '0';
            } else {
                toggle.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
            }
        });
    });
}

/* ===================================
   7. BOOKING FORM
   =================================== */
function initBookingForm() {
    const form = document.getElementById('bookingForm');
    const bookingSuccess = document.getElementById('bookingSuccess');
    const formTabs = document.querySelectorAll('.form-tab');
    const dateInput = document.getElementById('preferredDate');
    const downloadIcsBtn = document.getElementById('downloadIcs');
    const googleCalendarLink = document.getElementById('googleCalendarLink');
    
    // Store form data for calendar
    let formData = {};
    
    // Tab switching
    formTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            formTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            
            // Update appointment type select based on tab
            const appointmentType = document.getElementById('appointmentType');
            if (appointmentType) {
                if (tab.dataset.tab === 'video') {
                    appointmentType.value = 'video';
                } else {
                    appointmentType.value = 'in-person';
                }
            }
        });
    });
    
    // Date input restrictions
    if (dateInput) {
        // Set minimum date to today
        const today = new Date();
        const minDate = today.toISOString().split('T')[0];
        dateInput.min = minDate;
        
        // Disable Sundays
        dateInput.addEventListener('input', () => {
            const selectedDate = new Date(dateInput.value);
            if (selectedDate.getDay() === 0) { // Sunday
                const currentLang = localStorage.getItem('sote-lang') || 'hu';
                const message = currentLang === 'hu' 
                    ? 'Vasárnap nem foglalható időpont. Kérjük válasszon másik napot.'
                    : 'Sunday is not available for appointments. Please select another day.';
                alert(message);
                dateInput.value = '';
            }
        });
    }
    
    // Form validation and submission
    if (form) {
        // Real-time validation on blur
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                validateField(input);
            });
            
            input.addEventListener('input', () => {
                // Remove error state when user starts typing
                input.classList.remove('error');
                input.closest('.form-group')?.classList.remove('has-error');
            });
        });
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            const requiredInputs = form.querySelectorAll('[required]');
            
            requiredInputs.forEach(input => {
                if (!validateField(input)) {
                    isValid = false;
                }
            });
            
            if (isValid) {
                // Store form data
                formData = {
                    name: document.getElementById('fullName').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value,
                    type: document.getElementById('appointmentType').value,
                    department: document.getElementById('department').value,
                    date: document.getElementById('preferredDate').value,
                    time: document.getElementById('preferredTime').value,
                    notes: document.getElementById('notes').value
                };
                
                // Show success state
                form.hidden = true;
                bookingSuccess.hidden = false;
                
                // Setup calendar links
                setupCalendarLinks(formData);
            }
        });
    }
    
    // Download ICS file
    if (downloadIcsBtn) {
        downloadIcsBtn.addEventListener('click', () => {
            downloadICS(formData);
        });
    }
    
    function validateField(input) {
        const formGroup = input.closest('.form-group');
        let isValid = true;
        
        if (input.type === 'email') {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            isValid = emailRegex.test(input.value);
        } else if (input.type === 'checkbox') {
            isValid = input.checked;
        } else if (input.required) {
            isValid = input.value.trim() !== '';
        }
        
        if (!isValid) {
            input.classList.add('error');
            formGroup?.classList.add('has-error');
        } else {
            input.classList.remove('error');
            formGroup?.classList.remove('has-error');
        }
        
        return isValid;
    }
    
    function setupCalendarLinks(data) {
        // Google Calendar link
        if (googleCalendarLink && data.date && data.time) {
            const startDate = new Date(`${data.date}T${data.time}:00`);
            const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hour later
            
            const googleUrl = new URL('https://calendar.google.com/calendar/render');
            googleUrl.searchParams.set('action', 'TEMPLATE');
            googleUrl.searchParams.set('text', 'SOTE Sebészeti Klinika - Appointment');
            googleUrl.searchParams.set('dates', `${formatGoogleDate(startDate)}/${formatGoogleDate(endDate)}`);
            googleUrl.searchParams.set('details', `Department: ${data.department}\nType: ${data.type}\nNotes: ${data.notes || 'N/A'}`);
            googleUrl.searchParams.set('location', 'Üllői út 78, 1082 Budapest, Hungary');
            
            googleCalendarLink.href = googleUrl.toString();
        }
    }
    
    function formatGoogleDate(date) {
        return date.toISOString().replace(/-|:|\.\d{3}/g, '');
    }
    
    function downloadICS(data) {
        if (!data.date || !data.time) return;
        
        const startDate = new Date(`${data.date}T${data.time}:00`);
        const endDate = new Date(startDate.getTime() + 60 * 60 * 1000);
        
        const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//SOTE Sebészeti Klinika//EN
BEGIN:VEVENT
UID:${Date.now()}@sote-clinic.hu
DTSTAMP:${formatICSDate(new Date())}
DTSTART:${formatICSDate(startDate)}
DTEND:${formatICSDate(endDate)}
SUMMARY:SOTE Sebészeti Klinika - Appointment
DESCRIPTION:Department: ${data.department}\\nType: ${data.type}\\nPatient: ${data.name}\\nNotes: ${data.notes || 'N/A'}
LOCATION:Üllői út 78, 1082 Budapest, Hungary
END:VEVENT
END:VCALENDAR`;
        
        const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'sote-appointment.ics';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
    
    function formatICSDate(date) {
        return date.toISOString().replace(/-|:|\.\d{3}/g, '').slice(0, -1) + 'Z';
    }
}

/* ===================================
   8. CUSTOM CURSOR
   =================================== */
function initCustomCursor() {
    const cursor = document.getElementById('customCursor');
    
    if (!cursor) return;
    
    // Only enable on devices with fine pointer (mouse)
    if (window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.transform = `translate(${e.clientX - 5}px, ${e.clientY - 5}px)`;
        });
        
        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '1';
        });
        
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
        });
        
        // Enlarge cursor on interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .dept-card, .review-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform += ' scale(1.5)';
                cursor.style.background = 'var(--gold)';
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.style.background = 'var(--navy)';
            });
        });
    }
}

/* ===================================
   9. WHATSAPP LINK
   =================================== */
function initWhatsAppLink() {
    const currentLang = localStorage.getItem('sote-lang') || 'hu';
    updateWhatsAppLink(currentLang);
}

function updateWhatsAppLink(lang) {
    const whatsappLink = document.getElementById('whatsappLink');
    
    if (whatsappLink) {
        const messages = {
            hu: 'Szia! Szeretnék időpontot foglalni a SOTE Sebészeti Klinikára.',
            en: 'Hello! I would like to book an appointment at SOTE Surgical Clinic.'
        };
        
        const message = encodeURIComponent(messages[lang] || messages.hu);
        whatsappLink.href = `https://wa.me/36702345678?text=${message}`;
    }
}

/* ===================================
   UTILITY FUNCTIONS
   =================================== */

// Debounce function for performance
function debounce(func, wait = 100) {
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

// Throttle function for scroll events
function throttle(func, limit = 100) {
    let inThrottle;
    return function executedFunction(...args) {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}