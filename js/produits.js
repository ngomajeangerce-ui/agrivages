
        const productsData = {
            agricultural: [
                { name: "Tomate", image: "images/tomate.jpeg" },
                { name: "Carotte", image: "images/carottes.jpeg" },
                { name: "Poivron", image: "images/poivrons.jpeg" },
                { name: "Laitue", image: "images/laitue.jpeg" },
                { name: "Aubergines", image: "images/aubergines.jpeg" },
                { name: "Concombres", image: "images/concombres.jpeg" },
                { name: "Courgette", image: "images/courgettes.jpeg" },
                { name: "Céleri", image: "images/celeri.jpeg" },
                { name: "Persil", image: "images/persil.jpeg" },
                { name: "Ciboule", image: "images/ciboule.jpeg" },
                { name: "Gombo", image: "images/gombo.jpeg" },
                { name: "Choux", image: "images/choux.jpeg" }
            ],
            fruits: [
                { name: "Mangue", image: "images/mangue.jpeg" },
                { name: "Papaye", image: "images/papaye.jpeg" },
                { name: "Banane dessert", image: "images/banane_dessert.jpeg" },
                { name: "Pastèque", image: "images/pastèque.jpeg" },
                { name: "Ananas", image: "images/ananas.jpeg" },
                { name: "Barbadines", image: "images/bar.webp" },
                { name: "Orange", image: "images/orange.jpeg" },
                { name: "Banane plantain", image: "images/banane_planté.jpeg" }
            ],
            livestock: [
                { name: "Œufs fermiers", image: "images/oeuf.jpeg" },
                { name: "Poulet fermier", image: "images/poulet.jpeg" },
                { name: "Viande de porc", image: "images/17.jpeg" }
            ]
        };

        function createProductCard(product) {
            const card = document.createElement('div');
            card.className = 'product-card';
            
            card.innerHTML = `
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" 
                         onerror="this.src='https://via.placeholder.com/400x300/4CAF50/FFFFFF?text=${encodeURIComponent(product.name)}'">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-actions">
                        <a href="contact.html?product=${encodeURIComponent(product.name)}" class="btn btn-primary">
                            Commander
                        </a>
                    </div>
                </div>
            `;
            
            return card;
        }

        function renderProducts(category = 'all') {
            const containers = {
                agricultural: document.getElementById('agricultural-products'),
                fruits: document.getElementById('fruit-products'),
                livestock: document.getElementById('livestock-products')
            };

            // Vider tous les conteneurs
            Object.values(containers).forEach(container => {
                if (container) container.innerHTML = '';
            });

            // Afficher les produits selon la catégorie
            if (category === 'all' || category === 'agricultural') {
                productsData.agricultural.forEach(product => {
                    const card = createProductCard(product);
                    containers.agricultural.appendChild(card);
                });
            }

            if (category === 'all' || category === 'fruits') {
                productsData.fruits.forEach(product => {
                    const card = createProductCard(product);
                    containers.fruits.appendChild(card);
                });
            }

            if (category === 'all' || category === 'livestock') {
                productsData.livestock.forEach(product => {
                    const card = createProductCard(product);
                    containers.livestock.appendChild(card);
                });
            }
        }

        function filterProducts() {
            const category = document.getElementById('category-filter').value;
            const sort = document.getElementById('sort-filter').value;
            
            // Trier les données si nécessaire
            if (sort === 'name') {
                productsData.agricultural.sort((a, b) => a.name.localeCompare(b.name));
                productsData.fruits.sort((a, b) => a.name.localeCompare(b.name));
                productsData.livestock.sort((a, b) => a.name.localeCompare(b.name));
            } else if (sort === 'name-desc') {
                productsData.agricultural.sort((a, b) => b.name.localeCompare(a.name));
                productsData.fruits.sort((a, b) => b.name.localeCompare(a.name));
                productsData.livestock.sort((a, b) => b.name.localeCompare(a.name));
            }
            
            // Afficher/Masquer les sections
            const sections = {
                'agricultural': document.getElementById('agricoles'),
                'fruits': document.getElementById('fruitiers'),
                'livestock': document.getElementById('elevage')
            };
            
            if (category === 'all') {
                Object.values(sections).forEach(section => {
                    if (section) section.style.display = 'block';
                });
            } else {
                Object.keys(sections).forEach(key => {
                    if (sections[key]) {
                        sections[key].style.display = key === category ? 'block' : 'none';
                    }
                });
            }
            
            // Re-render les produits
            renderProducts(category);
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

        document.addEventListener('DOMContentLoaded', function() {
            setupMobileMenu();
            renderProducts('all');
            
            // Ajouter les écouteurs d'événements
            document.getElementById('category-filter').addEventListener('change', filterProducts);
            document.getElementById('sort-filter').addEventListener('change', filterProducts);
            
            // Scroll doux vers les sections
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    if (targetId !== '#') {
                        const targetElement = document.querySelector(targetId);
                        if (targetElement) {
                            targetElement.scrollIntoView({
                                behavior: 'smooth',
                                block: 'start'
                            });
                        }
                    }
                });
            });
        });