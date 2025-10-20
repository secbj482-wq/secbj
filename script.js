// SecBj.tech JavaScript functionality

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.querySelector('.md\\:hidden button');
    const mobileMenu = document.querySelector('.md\\:hidden .hidden');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }
});

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#certifications') {
                e.preventDefault();
                document.querySelector('section.py-24.bg-white').scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Card hover effects
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.bg-white.p-8.rounded-none, .bg-white.p-6.rounded-none');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Form validation and submission (if needed)
document.addEventListener('DOMContentLoaded', function() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            // Add form validation logic here
            console.log('Form submitted');
        });
    });
});

// Intersection Observer for animations on scroll
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for scroll animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Utility functions
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function toggleMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('active');
    }
}

// Chatbot functionality
document.addEventListener('DOMContentLoaded', function() {
    const chatbotButton = document.getElementById('chatbot-button');
    const chatbotPopup = document.getElementById('chatbot-popup');
    const chatbotClose = document.getElementById('chatbot-close');
    const chatbotInput = document.getElementById('chatbot-input');
    const chatbotSend = document.getElementById('chatbot-send');
    const chatbotMessages = document.getElementById('chatbot-messages');
    
    // Toggle chatbot popup
    if (chatbotButton && chatbotPopup) {
        chatbotButton.addEventListener('click', function() {
            chatbotPopup.classList.toggle('active');
            if (chatbotPopup.classList.contains('active')) {
                chatbotInput.focus();
            }
        });
    }
    
    // Close chatbot
    if (chatbotClose) {
        chatbotClose.addEventListener('click', function() {
            chatbotPopup.classList.remove('active');
        });
    }
    
    // Send message function
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (message) {
            addMessage(message, 'user');
            chatbotInput.value = '';
            
            // Simulate bot response
            setTimeout(() => {
                handleBotResponse(message);
            }, 1000);
        }
    }
    
    // Send message on button click
    if (chatbotSend) {
        chatbotSend.addEventListener('click', sendMessage);
    }
    
    // Send message on Enter key
    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Add message to chat
    function addMessage(text, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chatbot-message ${sender}`;
        messageDiv.textContent = text;
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }
    
    // Handle bot responses
    function handleBotResponse(userMessage) {
        const lowerMessage = userMessage.toLowerCase();
        let response = '';
        
        if (lowerMessage.includes('certification') || lowerMessage.includes('bcsj') || lowerMessage.includes('cnsa') || lowerMessage.includes('cehb') || lowerMessage.includes('bcpt') || lowerMessage.includes('cism-bj') || lowerMessage.includes('cism') || lowerMessage.includes('bcfa') || lowerMessage.includes('bscp') || lowerMessage.includes('cbeh') || lowerMessage.includes('bpcp') || lowerMessage.includes('bcms')) {
            response = 'Nous proposons 5 certifications béninoises : BCSJ (Benin Cyber Security Junior), CNSA (Certified Network Security Analyst), BCPT (Benin Certified Penetration Tester), CISM (Certified Information Security Manager – Benin) et CEHB (Certified Ethical Hacker – Benin). Quelle certification vous intéresse ?';
        } else if (lowerMessage.includes('prix') || lowerMessage.includes('coût') || lowerMessage.includes('tarif')) {
            response = 'Les tarifs varient selon la certification : BCSJ (75 000 FCFA), CNSA (120 000 FCFA), BCPT (180 000 FCFA), CISM (100 000 FCFA), CEHB (150 000 FCFA). Contactez-nous pour plus de détails.';
        } else if (lowerMessage.includes('inscription') || lowerMessage.includes('inscrire')) {
            response = 'Pour vous inscrire, visitez notre page de contact ou appelez-nous au +229 XX XX XX XX. Nous vous guiderons dans le processus d\'inscription.';
        } else if (lowerMessage.includes('durée') || lowerMessage.includes('temps')) {
            response = 'Les durées de formation sont : BCSJ (40h), CNSA (60h), BCPT (90h), CISM (50h), CEHB (80h). Toutes les formations sont 100% en ligne et adaptées à votre rythme.';
        } else if (lowerMessage.includes('événement') || lowerMessage.includes('atelier')) {
            response = 'Nous organisons régulièrement des conférences, ateliers et forums. Consultez notre page événements pour voir les prochaines dates.';
        } else if (lowerMessage.includes('contact') || lowerMessage.includes('téléphone')) {
            response = 'Vous pouvez nous contacter par email à contact@secbj.tech ou par téléphone au +229 XX XX XX XX. Notre équipe est disponible du lundi au vendredi.';
        } else if (lowerMessage.includes('bonjour') || lowerMessage.includes('salut') || lowerMessage.includes('hello')) {
            response = 'Bonjour ! Je suis l\'assistant virtuel de SecBj.tech. Comment puis-je vous aider aujourd\'hui ? Vous pouvez me poser des questions sur nos certifications béninoises, tarifs, inscriptions ou événements.';
        } else {
            response = 'Merci pour votre question ! Pour une assistance personnalisée, n\'hésitez pas à nous contacter directement. Puis-je vous aider avec des informations sur nos certifications béninoises ?';
        }
        
        addMessage(response, 'bot');
    }
    
    // Quick actions
    const quickActions = document.querySelectorAll('.quick-action-btn');
    quickActions.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.textContent;
            addMessage(action, 'user');
            setTimeout(() => {
                handleBotResponse(action);
            }, 500);
        });
    });
    
    // Initial welcome message
    if (chatbotMessages) {
        setTimeout(() => {
            addMessage('Bonjour ! Je suis votre assistant SecBj.tech. Comment puis-je vous aider ?', 'bot');
        }, 500);
    }
});
