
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

        function createProductCard(product) {
            const card = document.createElement('div');
            card.className = 'product-card';
            
            card.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-actions">
                        <a href="contact.html?product=${encodeURIComponent(product.name)}" class="btn btn-outline">Commander</a>
                    </div>
                </div>
            `;
            
            return card;
        }

        function generateFeaturedProducts() {
            const featuredContainer = document.getElementById('featured-products');
            
            if (!featuredContainer) return;
            
            const featuredProducts = [
                products.agricultural[0],
                products.fruits[0],
                products.livestock[0],
                products.livestock[1],
            ];
            
            featuredProducts.forEach(product => {
                if (product) {
                    const productCard = createProductCard(product);
                    featuredContainer.appendChild(productCard);
                }
            });
        }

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

        document.addEventListener('DOMContentLoaded', function() {
            generateFeaturedProducts();
            setupMobileMenu();
            updateCartCount();
        });