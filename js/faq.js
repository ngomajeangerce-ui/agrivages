
        const productsData = {
            agricultural: [],
            fruits: [],
            livestock: []
        };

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

        function setupFAQ() {
            const faqQuestions = document.querySelectorAll('.faq-question');
            
            faqQuestions.forEach(question => {
                question.addEventListener('click', () => {
                    const answer = question.nextElementSibling;
                    const icon = question.querySelector('.icon');
                    
                    document.querySelectorAll('.faq-answer.open').forEach(openAnswer => {
                        if (openAnswer !== answer) {
                            openAnswer.classList.remove('open');
                            openAnswer.previousElementSibling.classList.remove('active');
                            openAnswer.previousElementSibling.querySelector('.icon').textContent = '+';
                        }
                    });
                    
                    answer.classList.toggle('open');
                    question.classList.toggle('active');
                    icon.textContent = answer.classList.contains('open') ? '−' : '+';
                });
            });

            const categoryBtns = document.querySelectorAll('.faq-category-btn');
            const faqItems = document.querySelectorAll('.faq-item');
            const sectionTitles = document.querySelectorAll('.faq-section-title');
            
            categoryBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    const category = btn.dataset.category;
                    
                    categoryBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    
                    faqItems.forEach(item => {
                        if (category === 'all' || item.dataset.category === category) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                    
                    sectionTitles.forEach(title => {
                        if (category === 'all' || title.dataset.category === category) {
                            title.style.display = 'block';
                        } else {
                            title.style.display = 'none';
                        }
                    });
                });
            });

            const searchInput = document.querySelector('.search-input');
            
            searchInput.addEventListener('input', () => {
                const searchTerm = searchInput.value.toLowerCase().trim();
                
                if (searchTerm === '') {
                    const activeCategory = document.querySelector('.faq-category-btn.active').dataset.category;
                    categoryBtns.forEach(btn => {
                        if (btn.dataset.category === activeCategory) {
                            btn.click();
                        }
                    });
                    return;
                }
                
                categoryBtns.forEach(b => b.classList.remove('active'));
                document.querySelector('[data-category="all"]').classList.add('active');
                
                faqItems.forEach(item => {
                    item.style.display = 'none';
                });
                
                sectionTitles.forEach(title => {
                    title.style.display = 'none';
                });
                
                faqItems.forEach(item => {
                    const question = item.querySelector('.faq-question h3').textContent.toLowerCase();
                    const answer = item.querySelector('.faq-answer').textContent.toLowerCase();
                    
                    if (question.includes(searchTerm) || answer.includes(searchTerm)) {
                        item.style.display = 'block';
                        

                        const category = item.dataset.category;
                        const sectionTitle = document.querySelector(`.faq-section-title[data-category="${category}"]`);
                        if (sectionTitle) {
                            sectionTitle.style.display = 'block';
                        }
                        
                        if (answer.includes(searchTerm)) {
                            item.querySelector('.faq-question').classList.add('active');
                            item.querySelector('.faq-answer').classList.add('open');
                            item.querySelector('.icon').textContent = '−';
                        }
                    }
                });
            });
        }

        function updateCartCount() {
            const cart = JSON.parse(localStorage.getItem('agrivage_cart')) || [];
            const cartCount = document.querySelector('.cart-count');
            if (cartCount) {
                cartCount.textContent = cart.length;
            }
        }

        document.addEventListener('DOMContentLoaded', function() {
            setupMobileMenu();
            updateCartCount();
            setupFAQ();
            
            document.querySelectorAll('.faq-section-title').forEach(title => {
                const firstItem = title.nextElementSibling;
                if (firstItem && firstItem.classList.contains('faq-item')) {
                    firstItem.querySelector('.faq-question').classList.add('active');
                    firstItem.querySelector('.faq-answer').classList.add('open');
                    firstItem.querySelector('.icon').textContent = '−';
                }
            });
        });