const projectsData = {
    madabot: {
        title: "Madabot - Chatbot pour Agence de Voyage",
        description: "Chatbot intelligent développé pour une agence de voyage, capable de répondre aux besoins des visiteurs en français et malgache. Fonctionnalités incluent système de réservation, calcul de budget automatique et FAQ dynamique. Le chatbot utilise des bases de connaissances sans API externe pour une meilleure confidentialité des données.",
        technologies: ["HTML", "Tailwind CSS", "JavaScript", "Django", "Python"],
        github: "https://github.com/Tsong030205/madabot",
        image: "images/madabot.png"
    },
    taskly: {
        title: "Taskly - Gestionnaire de Tâches",
        description: "Application web moderne de gestion de tâches personnelles avec interface intuitive. Fonctionnalités : création, modification et suppression de tâches, catégorisation, dates d'échéance, et système de priorités. Architecture MVC avec base de données relationnelle.",
        technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
        github: "https://github.com/Tsong030205/taskly", 
        image: "images/taskly.png"
    },
    sondage: {
        title: "Sondage Online - Plateforme de Sondages",
        description: "Application web complète permettant la création, gestion et participation à des sondages en ligne. Développé dans le cadre d'un projet scolaire avec Django. Interface administrateur pour gérer les sondages et visualiser les résultats en temps réel.",
        technologies: ["Django", "Python", "HTML", "CSS", "JavaScript"],
        github: "https://github.com/Tsong030205/Sondage_project",
        image: "images/sondage.png"
    }
};

// === FONCTIONS PRINCIPALES ===

// Gestion du mode sombre/clair
function initTheme() {
    const themeToggle = document.getElementById('themeToggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.classList.add('dark');
    }
    
    themeToggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    });
}

// Navigation mobile
function initMobileMenu() {
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileMenu = document.getElementById('mobileMenu');
    
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Fermer le menu au clic sur un lien
    document.querySelectorAll('#mobileMenu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Filtrage des projets
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Retirer la classe active de tous les boutons
            filterButtons.forEach(btn => btn.classList.remove('active', 'bg-primary', 'text-white'));
            filterButtons.forEach(btn => btn.classList.add('bg-gray-200', 'dark:bg-gray-700'));
            
            // Ajouter la classe active au bouton cliqué
            button.classList.add('active', 'bg-primary', 'text-white');
            button.classList.remove('bg-gray-200', 'dark:bg-gray-700');
            
            const filter = button.getAttribute('data-filter');
            
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Modals des projets
function initProjectModals() {
    const modal = document.getElementById('projectModal');
    const closeModal = document.getElementById('closeModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const viewDetailsButtons = document.querySelectorAll('.view-details');
    
    function openModal(projectKey) {
        const project = projectsData[projectKey];
        if (!project) return;
        
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalDescription').textContent = project.description;
        document.getElementById('modalImage').src = project.image;
        document.getElementById('modalImage').alt = project.title;
        document.getElementById('modalGithub').href = project.github;
        
        const technologiesContainer = document.getElementById('modalTechnologies');
        technologiesContainer.innerHTML = '';
        
        project.technologies.forEach(tech => {
            const span = document.createElement('span');
            span.className = 'bg-primary text-white px-3 py-1 rounded text-sm';
            span.textContent = tech;
            technologiesContainer.appendChild(span);
        });
        
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
    
    function closeModalFunc() {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
    
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', () => {
            const projectKey = button.getAttribute('data-project');
            openModal(projectKey);
        });
    });
    
    closeModal.addEventListener('click', closeModalFunc);
    closeModalBtn.addEventListener('click', closeModalFunc);
    
    // Fermer la modal en cliquant à l'extérieur
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
}

// Validation du formulaire
// Initialisation EmailJS
emailjs.init("s67eEXXNM8_fddGZL");

// Validation du formulaire (améliorée)
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = document.getElementById('btnText');
    const loadingSpinner = document.getElementById('loadingSpinner');
    
    // Fonction utilitaire pour afficher feedback
    function showFeedback(message, type = 'success') {
        formFeedback.textContent = message;
        formFeedback.className = `p-4 rounded-lg mb-4 ${type === 'success' ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 border border-green-300' : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 border border-red-300'}`;
        formFeedback.classList.remove('hidden');
        formFeedback.focus();  // Accessibilité : focus auto pour screen readers
        setTimeout(() => formFeedback.classList.add('hidden'), 5000);  // Auto-hide
    }
    
        // Validation avancée
    function validateForm() {
        let isValid = true;
        const errors = {};  // Stocke erreurs par champ

        // Nom : Min 2 chars, pas de script (anti-XSS basique)
        const name = document.getElementById('name').value.trim();
        if (name.length < 2 || /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi.test(name)) {
            errors.name = 'Le nom doit faire au moins 2 caractères et ne pas contenir de code malveillant.';
            isValid = false;
        }

        // Email : Regex stricte
        const email = document.getElementById('email').value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errors.email = 'Veuillez entrer un email valide (ex: nom@exemple.com).';
            isValid = false;
        }

        // Sujet : Min 5 chars
        const subject = document.getElementById('subject').value.trim();
        if (subject.length < 5) {
            errors.subject = 'Le sujet doit faire au moins 5 caractères.';
            isValid = false;
        }

        // Message : Min 10 chars
        const message = document.getElementById('message').value.trim();
        if (message.length < 10) {
            errors.message = 'Le message doit faire au moins 10 caractères.';
            isValid = false;
        }

        // Afficher erreurs inline
        Object.keys(errors).forEach(field => {
            const errorEl = document.getElementById(`${field}-error`);
            if (errorEl) {
                errorEl.textContent = errors[field];
                errorEl.classList.remove('hidden');
                document.getElementById(field).classList.add('border-red-500', 'focus:ring-red-500');
            }
        });

        // Cacher erreurs si valid
        if (isValid) {
            ['name', 'email', 'subject', 'message'].forEach(field => {
                const errorEl = document.getElementById(`${field}-error`);
                if (errorEl) errorEl.classList.add('hidden');
                document.getElementById(field).classList.remove('border-red-500', 'focus:ring-red-500');
            });
        }

        return isValid;
    }
    
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Validation
        if (!validateForm()) {
            showFeedback('Veuillez corriger les erreurs indiquées.', 'error');
            return;
        }
        
        // UI Loading
        submitBtn.disabled = true;
        btnText.textContent = 'Envoi en cours...';
        loadingSpinner.classList.remove('hidden');
        formFeedback.classList.add('hidden');  // Cache feedback précédent
        
        try {
            // Envoi EmailJS (async)
            const result = await emailjs.sendForm('service_traee7n', 'template_orgafyn', contactForm);
            console.log('Email envoyé !', result.status, result.text);  // Debug
            
            showFeedback('Message envoyé avec succès ! Je vous répondrai bientôt. 😊', 'success');
            contactForm.reset();  // Reset formulaire
        } catch (error) {
            console.error('Erreur EmailJS:', error);  // Debug
            showFeedback(`Erreur d\'envoi : ${error.text || 'Vérifiez votre connexion et réessayez.'}`, 'error');
        } finally {
            // Reset UI
            submitBtn.disabled = false;
            btnText.textContent = 'Envoyer le message';
            loadingSpinner.classList.add('hidden');
        }
    });
    
    // Validation en temps réel (bonus UX)
    ['name', 'email', 'subject', 'message'].forEach(field => {
        document.getElementById(field).addEventListener('blur', validateForm);
        document.getElementById(field).addEventListener('input', () => {
            const errorEl = document.getElementById(`${field}-error`);
            if (errorEl) errorEl.classList.add('hidden');
        });
    });
}

// Navigation fluide
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Animation au scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    document.querySelectorAll('.project-card, .bg-gradient-to-br').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// === INITIALISATION AU CHARGEMENT ===
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileMenu();
    initProjectFilter();
    initProjectModals();
    initContactForm();
    initSmoothScroll();
    initScrollAnimations();
    
    console.log('🎉 Portfolio chargé avec succès !');
});

// Gestion du rechargement pour la navigation fluide
window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});