
        const products = {
            agricultural: [
                { 
                    id: 1, 
                    name: "Tomates", 
                    image: "images/tomate.jpeg", 
                    category: "agricultural" 
                }
            ],
            
            fruits: [
                { 
                    id: 12, 
                    name: "Bananes Plantain", 
                    image: "images/banane_planté.jpeg", 
                    category: "fruits" 
                }
            ],

            livestock: [
                { 
                    id: 15, 
                    name: "Œufs (12)", 
                    image: "images/oeuf.jpeg", 
                    category: "livestock" 
                },
                { 
                    id: 17, 
                    name: "Viande de Porc", 
                    image: "images/17.jpeg", 
                    category: "livestock" 
                }
            ]
        };

        let cart = JSON.parse(localStorage.getItem('agrivage_cart')) || [];

        function setupMobileMenu() {
            const mobileBtn = document.querySelector('.mobile-menu');
            const nav = document.querySelector('nav');
            const overlay = document.getElementById('overlay');

            function openMenu() {
                nav.classList.add('open');
                overlay.classList.add('show');
                document.body.classList.add('no-scroll');
                mobileBtn.setAttribute('aria-expanded', 'true');
                mobileBtn.textContent = '✕';
            }
            
            function closeMenu() {
                nav.classList.remove('open');
                overlay.classList.remove('show');
                document.body.classList.remove('no-scroll');
                mobileBtn.setAttribute('aria-expanded', 'false');
                mobileBtn.textContent = '☰';
            }

            mobileBtn.addEventListener('click', () => {
                nav.classList.contains('open') ? closeMenu() : openMenu();
            });
            
            overlay.addEventListener('click', closeMenu);
            
            window.addEventListener('resize', () => {
                if (window.innerWidth > 768) {
                    closeMenu();
                }
            });
        }

        function updateCartCount() {
            const cartCount = document.querySelector('.cart-count');
            if (cartCount) {
                cartCount.textContent = cart.length;
            }
        }


        function showNotification(message) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 5000);
        }

        function setupContactForm() {
            const contactForm = document.getElementById('contactForm');
            
            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    
                    const name = document.getElementById('name').value.trim();
                    const email = document.getElementById('email').value.trim();
                    const subject = document.getElementById('subject').value.trim();
                    const message = document.getElementById('message').value.trim();
                    
                    if (!name || !email || !subject || !message) {
                        showNotification('Veuillez remplir tous les champs obligatoires.');
                        return;
                    }
                    
                    showNotification('Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.');
                    
                    this.reset();
                });
            }
        }

        document.addEventListener('DOMContentLoaded', function() {
            setupMobileMenu();
            updateCartCount();
            setupContactForm();
        });